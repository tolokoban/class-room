<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * Rename a presentation of the current user, or move it. Only the given attributes are changed.
 *
 * @param mixed $input
 * ```ts
 * {
 *   presentationId: number // Field `id` of table `presentation`.
 *   name?: string
 *   folder?: number | null // New folder, or `null` to move it to the root.
 * }
 * ```
 * @return int
 * * 0: Presentation updated.
 * * -80301: Invalid input.
 * * -80302: There is no presentation (or folder) with this ID.
 * * -80303: You are not the owner of this presentation (or folder).
 * * -80304: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $presentationId = $input["presentationId"] ?? null;
    $hasName = is_array($input) && array_key_exists("name", $input);
    $hasFolder = is_array($input) && array_key_exists("folder", $input);
    $name = $hasName ? sanitizePresentationName($input["name"]) : null;
    $folder = $hasFolder ? $input["folder"] : null;
    if (!is_int($presentationId) || $name === false || ($folder !== null && !is_int($folder))) {
        error_log("[presentation/update] Invalid input.");
        return -80301;
    }

    $presentation = resolvePresentation($presentationId, 80300, "presentation/update");
    if (is_int($presentation)) {
        return $presentation;
    }
    if ($folder !== null) {
        $resolved = resolvePresentationFolder($folder, 80300, "presentation/update");
        if (is_int($resolved)) {
            return $resolved;
        }
    }

    try {
        $DB->query(
            "UPDATE `{$DB->table("presentation")}` SET `name` = ?, `folder` = ? WHERE `id` = ?",
            $name ?? $presentation["name"],
            $hasFolder ? $folder : $presentation["folder"],
            $presentationId
        );
    } catch (Exception $exception) {
        error_log("[presentation/update] Database error: " . $exception->getMessage());
        return -80304;
    }
    return 0;
}
