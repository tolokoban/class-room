<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * Permanently delete an image of a presentation of the current user.
 * It must not be used by any (saved) slide of the presentation, nor by its styles.
 *
 * @param mixed $input
 * ```ts
 * {
 *   imageId: number // Field `id` of table `presentation_image`.
 * }
 * ```
 * @return mixed In case of success: `0`. Otherwise:
 * * -81401: Invalid input.
 * * -81402: There is no image with this ID.
 * * -81403: You are not the owner of this image.
 * * -81404: This image is used by a slide, or by the styles.
 * * -81405: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $imageId = $input["imageId"] ?? null;
    if (!is_int($imageId)) {
        error_log("[presentation/image-delete] Invalid input.");
        return -81401;
    }
    $image = resolvePresentationImage($imageId, 81400, "presentation/image-delete");
    if (is_int($image)) {
        return $image;
    }
    if (isPresentationImageUsed($image["presentation"], $imageId)) {
        error_log("[presentation/image-delete] Image #$imageId is used by a slide or the styles.");
        return -81404;
    }
    try {
        $DB->query("DELETE FROM `{$DB->table("presentation_image")}` WHERE `id` = ?", $imageId);
    } catch (Exception $exception) {
        error_log("[presentation/image-delete] Database error: " . $exception->getMessage());
        return -81405;
    }
    foreach (getPresentationImagePaths($imageId, $image["mime"]) as $path) {
        deleteFileContent($path);
    }
    return 0;
}
