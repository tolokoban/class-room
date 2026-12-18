<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * Replace the content of an image of a presentation of the current user.
 * Its ID does not change: the slides that use it (`image:{imageId}`) display the new content.
 *
 * @param mixed $input
 * ```ts
 * {
 *   imageId: number // Field `id` of table `presentation_image`.
 *   data: string // Content of the image (WebP, PNG or JPEG), encoded in base64.
 *   preview?: string // Content of the preview (WebP), encoded in base64.
 * }
 * ```
 * @return mixed In case of success: `0`. Otherwise:
 * * -81301: Invalid input.
 * * -81302: There is no image with this ID.
 * * -81303: You are not the owner of this image.
 * * -81304: The image is too large (see `PRESENTATION_MAX_IMAGE_SIZE`).
 * * -81305: This is not an image of an accepted type.
 * * -81306: Unable to store the image on the server (reported in the logs).
 * * -81307: Database error (reported in the logs).
 * * -81308: The preview is not a WebP image, or it is too large.
 */
function entrypoint($input)
{
    global $DB;

    $imageId = $input["imageId"] ?? null;
    $decoded = decodePresentationImageInput($input);
    if (!is_int($imageId) || $decoded === false) {
        error_log("[presentation/image-update] Invalid input.");
        return -81301;
    }
    [$content, $preview] = $decoded;
    $image = resolvePresentationImage($imageId, 81300, "presentation/image-update");
    if (is_int($image)) {
        return $image;
    }
    $mime = checkPresentationImage($content, $preview, 81300, "presentation/image-update");
    if (is_int($mime)) {
        return $mime;
    }

    if (!writePresentationImageFiles($imageId, $mime, $content, $preview)) {
        return -81306;
    }
    // The extension of the file changes with the type.
    $oldPath = getPresentationImagePath($imageId, $image["mime"]);
    if ($oldPath !== getPresentationImagePath($imageId, $mime)) {
        deleteFileContent($oldPath);
    }
    try {
        $DB->query(
            "UPDATE `{$DB->table("presentation_image")}` SET `mime` = ?, `size` = ? WHERE `id` = ?",
            $mime,
            strlen($content),
            $imageId
        );
    } catch (Exception $exception) {
        error_log("[presentation/image-update] Database error: " . $exception->getMessage());
        return -81307;
    }
    return 0;
}
