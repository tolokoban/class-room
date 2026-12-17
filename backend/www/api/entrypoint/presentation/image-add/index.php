<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * Store an image for the slides of a presentation of the current user.
 * It is then displayed with `![…](image:{imageId})`.
 * Like any image that no slide uses, it is deleted after 24 hours if it is not inserted in a slide.
 *
 * @param mixed $input
 * ```ts
 * {
 *   presentationId: number // Field `id` of table `presentation`.
 *   data: string // Content of the image (WebP, PNG or JPEG), encoded in base64.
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
 */
function entrypoint($input)
{
    global $DB;

    $presentationId = $input["presentationId"] ?? null;
    $data = $input["data"] ?? null;
    $content = is_string($data) ? base64_decode($data, true) : false;
    if (!is_int($presentationId) || $content === false || $content === "") {
        error_log("[presentation/image-add] Invalid input.");
        return -81001;
    }
    $presentation = resolvePresentation($presentationId, 81000, "presentation/image-add");
    if (is_int($presentation)) {
        return $presentation;
    }
    $size = strlen($content);
    if ($size > PRESENTATION_MAX_IMAGE_SIZE) {
        error_log("[presentation/image-add] Image too large: $size bytes.");
        return -81004;
    }
    $mime = @getimagesizefromstring($content)["mime"] ?? "";
    if (!isset(PRESENTATION_IMAGE_EXTENSIONS[$mime])) {
        error_log("[presentation/image-add] Invalid type of image: \"$mime\".");
        return -81005;
    }

    collectPresentationGarbage();
    $table = $DB->table("presentation_image");
    try {
        $DB->query(
            "INSERT INTO `$table` (`presentation`, `mime`, `size`, `unused_since`) VALUES (?, ?, ?, ?)",
            $presentationId,
            $mime,
            $size,
            time()
        );
        $imageId = (int) $DB->lastId();
    } catch (Exception $exception) {
        error_log("[presentation/image-add] Database error: " . $exception->getMessage());
        return -81007;
    }

    $path = getPresentationImagePath($imageId, $mime);
    $dir = dirname($path);
    if ((!is_dir($dir) && !@mkdir($dir, 0775, true) && !is_dir($dir)) || @file_put_contents($path, $content) !== $size) {
        error_log("[presentation/image-add] Unable to write \"$path\".");
        deleteFileContent($path);
        $DB->query("DELETE FROM `$table` WHERE `id` = ?", $imageId);
        return -81006;
    }
    return ["imageId" => $imageId];
}
