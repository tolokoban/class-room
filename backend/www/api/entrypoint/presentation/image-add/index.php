<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * Store an image for the slides of a presentation of the current user.
 * It is then displayed with `![…](image:{imageId})`.
 * It is only deleted with `image-delete`, or with its presentation.
 * The browser also sends a small preview (WebP, at most `PRESENTATION_PREVIEW_MAX_WIDTH` pixels wide),
 * displayed while the image is loading (see `image-get`).
 *
 * @param mixed $input
 * ```ts
 * {
 *   presentationId: number // Field `id` of table `presentation`.
 *   data: string // Content of the image (WebP, PNG or JPEG), encoded in base64.
 *   preview?: string // Content of the preview (WebP), encoded in base64.
 * }
 * ```
 * @return mixed In case of success: `{ imageId: number }`. Otherwise:
 * * -81001: Invalid input.
 * * -81002: There is no presentation with this ID.
 * * -81003: You are not the owner of this presentation.
 * * -81004: The image is too large (see `PRESENTATION_MAX_IMAGE_SIZE`).
 * * -81005: This is not an image of an accepted type.
 * * -81006: Unable to store the image on the server (reported in the logs).
 * * -81007: Database error (reported in the logs).
 * * -81008: The preview is not a WebP image, or it is too large.
 */
function entrypoint($input)
{
    global $DB;

    $presentationId = $input["presentationId"] ?? null;
    $decoded = decodePresentationImageInput($input);
    if (!is_int($presentationId) || $decoded === false) {
        error_log("[presentation/image-add] Invalid input.");
        return -81001;
    }
    [$content, $preview] = $decoded;
    $presentation = resolvePresentation($presentationId, 81000, "presentation/image-add");
    if (is_int($presentation)) {
        return $presentation;
    }
    $mime = checkPresentationImage($content, $preview, 81000, "presentation/image-add");
    if (is_int($mime)) {
        return $mime;
    }

    $table = $DB->table("presentation_image");
    try {
        $DB->query(
            "INSERT INTO `$table` (`presentation`, `mime`, `size`) VALUES (?, ?, ?)",
            $presentationId,
            $mime,
            strlen($content)
        );
        $imageId = (int) $DB->lastId();
    } catch (Exception $exception) {
        error_log("[presentation/image-add] Database error: " . $exception->getMessage());
        return -81007;
    }

    if (!writePresentationImageFiles($imageId, $mime, $content, $preview)) {
        foreach (getPresentationImagePaths($imageId, $mime) as $path) {
            deleteFileContent($path);
        }
        $DB->query("DELETE FROM `$table` WHERE `id` = ?", $imageId);
        return -81006;
    }
    return ["imageId" => $imageId];
}
