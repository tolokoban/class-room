<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";
require_once __DIR__ . "/../../../activity.php";

$ROLE = "";

/**
 * Send the content of an image of a presentation. It is the source of an `<img>`,
 * so the input is in the query string:
 * `api/presentation/image-get?imageId=12&classroomCode=ABC`.
 * With `preview=1`, its preview is sent instead (or the image itself if it has none).
 *
 * The owner of the presentation can always read it (`classroomCode` is not needed).
 * Anybody else can only read it while the presentation is the current activity
 * of the class room `classroomCode`, and if both belong to the same teacher.
 *
 * @param mixed $input
 * ```ts
 * {
 *   imageId: number // Field `id` of table `presentation_image`.
 *   classroomCode?: string // Field `code` of table `class`.
 *   preview?: "1" // To get the preview (WebP, at most 240 pixels wide).
 * }
 * ```
 * @return mixed In case of success, the content of the image is sent
 * and the script stops. Otherwise (with the matching HTTP status):
 * * -81101: Invalid input.
 * * -81102: There is no image with this ID.
 * * -81103: This presentation is not the current activity of the class room.
 * * -81104: The content of the image is missing on the server (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $imageId = $input["imageId"] ?? $_GET["imageId"] ?? null;
    if (is_string($imageId) && ctype_digit($imageId)) {
        $imageId = (int) $imageId;
    }
    $classroomCode = $input["classroomCode"] ?? $_GET["classroomCode"] ?? null;
    $preview = $input["preview"] ?? $_GET["preview"] ?? null;
    if (
        !is_int($imageId) ||
        ($classroomCode !== null && !is_string($classroomCode)) ||
        ($preview !== null && $preview !== "1" && $preview !== true)
    ) {
        error_log("[presentation/image-get] Invalid input.");
        http_response_code(400);
        return -81101;
    }

    $stmt = $DB->query(
        "SELECT `i`.*, `p`.`user` FROM `{$DB->table("presentation_image")}` AS `i`
         JOIN `{$DB->table("presentation")}` AS `p` ON `p`.`id` = `i`.`presentation`
         WHERE `i`.`id` = ?",
        $imageId
    );
    $image = $stmt === false ? false : $stmt->fetch();
    if ($image === false) {
        error_log("[presentation/image-get] Image #$imageId does not exist.");
        http_response_code(404);
        return -81102;
    }

    if (!canGetPresentationImage($image, $classroomCode)) {
        error_log("[presentation/image-get] Presentation #{$image["presentation"]} is not the current activity.");
        http_response_code(403);
        return -81103;
    }

    $previewPath = getPresentationPreviewPath($imageId);
    if ($preview !== null && is_file($previewPath)) {
        sendFileContent($previewPath, basename($previewPath), "image/webp");
        return;
    }
    $path = getPresentationImagePath($imageId, $image["mime"]);
    if (!is_file($path)) {
        error_log("[presentation/image-get] Missing content for image #$imageId: \"$path\".");
        http_response_code(404);
        return -81104;
    }
    sendFileContent($path, basename($path), $image["mime"]);
}

/**
 * The owner can always get the image. The students only while the presentation
 * is the current activity of the class room. A teacher can set any code as current
 * activity: the presentation must belong to them, otherwise they could read the images
 * of the other teachers.
 */
function canGetPresentationImage(array $image, ?string $classroomCode): bool
{
    $user = $_SESSION["USER"] ?? null;
    if ($user !== null && (int) $image["user"] === $user["id"]) {
        return true;
    }
    if (!isNonEmptyString($classroomCode)) {
        return false;
    }
    $class = findClassByCode($classroomCode);
    return $class !== false
        && $class["user"] === (int) $image["user"]
        && isCurrentPresentation((int) $image["presentation"], $class["activity"]);
}
