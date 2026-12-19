<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/** Maximum number of slides of a presentation. */
const PRESENTATION_MAX_SLIDES = 1000;

/** Maximum size of the markdown of a slide, in bytes. */
const PRESENTATION_MAX_MARKDOWN_SIZE = 1024 * 1024;

/**
 * Replace all the slides of a presentation of the current user, and its styles.
 *
 * `revision` must be the current one: otherwise, the slides have been changed in another tab,
 * and they would be lost. Sending twice the same slides is harmless (the answer to the first request
 * may have been lost).
 *
 * @param mixed $input
 * ```ts
 * {
 *   presentationId: number // Field `id` of table `presentation`.
 *   revision: number // See `presentation/slides`.
 *   // Exactly one of `markdown` and `activity` is not `null`.
 *   // `activity` is empty if it has not been chosen yet.
 *   // `enabled` is optional: `true` by default.
 *   // `tags` is optional: `[]` by default. A tag is made of uppercase letters (A-Z), digits and
 *   // dashes (32 characters at most), and a slide has 20 tags at most.
 *   slides: Array<{
 *     markdown: string | null, activity: string | null, enabled?: boolean, tags?: string[]
 *   }>
 *   // Optional: styles of the whole presentation (see `SlideStyle` in the frontend), `{}` for
 *   // the default ones. Without it, they do not change.
 *   style?: object
 * }
 * ```
 * @return mixed In case of success: `{ revision: number }` (the new one). Otherwise:
 * * -80901: Invalid input.
 * * -80902: There is no presentation with this ID.
 * * -80903: You are not the owner of this presentation.
 * * -80904: The slides have been changed since this revision.
 * * -80905: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $presentationId = $input["presentationId"] ?? null;
    $revision = $input["revision"] ?? null;
    $slides = parsePresentationSlides($input["slides"] ?? null);
    $hasStyle = array_key_exists("style", $input);
    $style = $hasStyle ? encodePresentationStyle($input["style"]) : null;
    if (!is_int($presentationId) || !is_int($revision) || $slides === false || $style === false) {
        error_log("[presentation/slides-set] Invalid input.");
        return -80901;
    }
    $presentation = resolvePresentation($presentationId, 80900, "presentation/slides-set");
    if (is_int($presentation)) {
        return $presentation;
    }

    $DB->begin();
    try {
        // Lock the presentation, in case of simultaneous requests.
        $row = $DB->query(
            "SELECT `revision`, `style` FROM `{$DB->table("presentation")}` WHERE `id` = ? FOR UPDATE",
            $presentationId
        )->fetch();
        $current = $row === false ? null : (int) $row["revision"];
        if ($current !== $revision) {
            $isSame = $current !== null && listPresentationSlides($presentationId) === $slides
                && (!$hasStyle || $row["style"] === $style);
            $DB->rollback();
            if ($isSame) {
                return ["revision" => $current];
            }
            error_log("[presentation/slides-set] Presentation #$presentationId has been changed since revision $revision.");
            return -80904;
        }
        replacePresentationSlides($presentationId, $slides);
        if ($hasStyle) {
            $DB->query(
                "UPDATE `{$DB->table("presentation")}` SET `revision` = ?, `style` = ? WHERE `id` = ?",
                $revision + 1,
                $style,
                $presentationId
            );
        } else {
            $DB->query(
                "UPDATE `{$DB->table("presentation")}` SET `revision` = ? WHERE `id` = ?",
                $revision + 1,
                $presentationId
            );
        }
        $DB->commit();
    } catch (Exception $exception) {
        $DB->rollback();
        error_log("[presentation/slides-set] Database error: " . $exception->getMessage());
        return -80905;
    }
    return ["revision" => $revision + 1];
}

/**
 * Check the slides sent by the browser.
 *
 * @return array|false The slides (see `listPresentationSlides()`), or `false` if they are invalid.
 */
function parsePresentationSlides($slides)
{
    if (!is_array($slides) || !array_is_list($slides) || count($slides) > PRESENTATION_MAX_SLIDES) {
        return false;
    }
    $result = [];
    foreach ($slides as $slide) {
        $markdown = $slide["markdown"] ?? null;
        $activity = $slide["activity"] ?? null;
        $enabled = $slide["enabled"] ?? true;
        $tags = parsePresentationSlideTags($slide["tags"] ?? []);
        $isValid = $activity === null
            ? is_string($markdown) && strlen($markdown) <= PRESENTATION_MAX_MARKDOWN_SIZE
            : $markdown === null && is_string($activity) && strlen($activity) <= 255
                && preg_match('#^([\w-]+(/[\w-]+)*)?$#D', $activity) === 1;
        if (!$isValid || !is_bool($enabled) || $tags === false) {
            return false;
        }
        $result[] = [
            "markdown" => $markdown,
            "activity" => $activity,
            "enabled" => $enabled,
            "tags" => $tags,
        ];
    }
    return $result;
}

/**
 * Replace the rows of table `presentation_slide`. Call it inside a transaction.
 */
function replacePresentationSlides(int $presentation, array $slides): void
{
    global $DB;

    $table = $DB->table("presentation_slide");
    $DB->query("DELETE FROM `$table` WHERE `presentation` = ?", $presentation);
    foreach ($slides as $position => $slide) {
        $DB->query(
            "INSERT INTO `$table` (`presentation`, `position`, `markdown`, `activity`, `enabled`, `tags`)
             VALUES (?, ?, ?, ?, ?, ?)",
            $presentation,
            $position,
            $slide["markdown"],
            $slide["activity"],
            $slide["enabled"] ? 1 : 0,
            encodePresentationSlideTags($slide["tags"])
        );
    }
}
