<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * Permanently delete a presentation of the current user, with its slides and their images.
 * The class rooms where it is the current activity have no current activity anymore.
 *
 * @param mixed $input
 * ```ts
 * {
 *   presentationId: number // Field `id` of table `presentation`.
 * }
 * ```
 * @return int
 * * 0: Presentation deleted.
 * * -80401: Invalid input.
 * * -80402: There is no presentation with this ID.
 * * -80403: You are not the owner of this presentation.
 * * -80404: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $presentationId = $input["presentationId"] ?? null;
    if (!is_int($presentationId)) {
        error_log("[presentation/delete] Invalid input.");
        return -80401;
    }
    $presentation = resolvePresentation($presentationId, 80400, "presentation/delete");
    if (is_int($presentation)) {
        return $presentation;
    }

    $DB->begin();
    try {
        $images = deletePresentation($presentationId);
        $DB->commit();
    } catch (Exception $exception) {
        $DB->rollback();
        error_log("[presentation/delete] Database error: " . $exception->getMessage());
        return -80404;
    }
    array_map("deleteFileContent", $images);
    return 0;
}
