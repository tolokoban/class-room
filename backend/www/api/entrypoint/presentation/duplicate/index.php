<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * Duplicate a presentation of the current user, in the same folder.
 * Its images (with new IDs) and its styles (with the rules on the tags of its layers) are copied,
 * and its slides too if `slides` is `true`. The references to the images (`image:12`)
 * in the slides and the styles point to the copies.
 *
 * @param mixed $input
 * ```ts
 * {
 *   presentationId: number // Field `id` of table `presentation`.
 *   name: string // Name of the copy: no other presentation of the folder can have it.
 *   slides: boolean // `false` to create a copy without any slide.
 * }
 * ```
 * @return mixed In case of success: `{ presentationId: number }` (the copy). Otherwise:
 * * -81601: Invalid input.
 * * -81602: There is no presentation with this ID.
 * * -81603: You are not the owner of this presentation.
 * * -81604: There is already a presentation with this name in this folder.
 * * -81605: Unable to copy the images on the server (reported in the logs).
 * * -81606: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $presentationId = $input["presentationId"] ?? null;
    $name = sanitizePresentationName($input["name"] ?? null);
    $withSlides = $input["slides"] ?? null;
    if (!is_int($presentationId) || $name === false || !is_bool($withSlides)) {
        error_log("[presentation/duplicate] Invalid input.");
        return -81601;
    }
    $presentation = resolvePresentation($presentationId, 81600, "presentation/duplicate");
    if (is_int($presentation)) {
        return $presentation;
    }
    if (isPresentationNameUsed($presentation["folder"], $name)) {
        error_log("[presentation/duplicate] The name \"$name\" is already used in this folder.");
        return -81604;
    }

    $written = [];
    $DB->begin();
    try {
        $copyId = duplicatePresentation($presentation, $name, $withSlides, $written);
        if ($copyId === null) {
            $DB->rollback();
            array_map("deleteFileContent", $written);
            return -81605;
        }
        $DB->commit();
    } catch (Exception $exception) {
        $DB->rollback();
        array_map("deleteFileContent", $written);
        error_log("[presentation/duplicate] Database error: " . $exception->getMessage());
        return -81606;
    }
    return ["presentationId" => $copyId];
}

/**
 * Create the copy, with its images and its slides. Call it inside a transaction.
 *
 * @param string[] $written The paths of the files written are appended to it.
 * @return int|null The ID of the copy, or `null` if an image could not be copied.
 */
function duplicatePresentation(array $presentation, string $name, bool $withSlides, array &$written): ?int
{
    global $DB;

    $DB->query(
        "INSERT INTO `{$DB->table("presentation")}` (`user`, `folder`, `name`) VALUES (?, ?, ?)",
        $presentation["user"],
        $presentation["folder"],
        $name
    );
    $copyId = (int) $DB->lastId();

    $table = $DB->table("presentation_image");
    $stmt = $DB->query("SELECT * FROM `$table` WHERE `presentation` = ? ORDER BY `id`", $presentation["id"]);
    $ids = [];
    foreach ($stmt === false ? [] : $stmt->fetchAll() as $image) {
        $DB->query(
            "INSERT INTO `$table` (`presentation`, `mime`, `size`) VALUES (?, ?, ?)",
            $copyId,
            $image["mime"],
            $image["size"]
        );
        $imageId = (int) $DB->lastId();
        $ids[(int) $image["id"]] = $imageId;
        if (!copyPresentationImageFiles((int) $image["id"], $imageId, $image["mime"], $written)) {
            return null;
        }
    }

    $style = $presentation["style"];
    $DB->query(
        "UPDATE `{$DB->table("presentation")}` SET `style` = ? WHERE `id` = ?",
        $style === null ? null : replacePresentationImageIds($style, $ids),
        $copyId
    );
    if ($withSlides) {
        $slides = array_map(
            fn($slide) => [
                ...$slide,
                "markdown" => $slide["markdown"] === null ? null : replacePresentationImageIds($slide["markdown"], $ids),
            ],
            listPresentationSlides($presentation["id"])
        );
        replacePresentationSlides($copyId, $slides);
    }
    return $copyId;
}
