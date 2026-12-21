<?php

require_once __DIR__ . "/db.php";
// For `getFolderAncestors()` and `getFolderSubtree()`: they only need the attribute `parent`.
require_once __DIR__ . "/file.php";

/**
 * Slides presentations of the teachers (tables `presentation_folder`, `presentation`,
 * `presentation_slide` and `presentation_image`).
 */

/** Prefix of the activity code of a presentation: `presentation/{id}/{page}`. */
const PRESENTATION_ACTIVITY_PREFIX = "presentation/";

/** Folder of the content of the images of the slides. */
const PRESENTATION_IMAGES_ROOT = FILES_ROOT . "/presentations";

/** Maximum size of an image in bytes. */
const PRESENTATION_MAX_IMAGE_SIZE = 10 * 1024 * 1024;

/** Maximum size of the styles of a presentation, in JSON (column `style`, a TEXT). */
const PRESENTATION_MAX_STYLE_SIZE = 65535;

/** Maximum width (in pixels) of the preview of an image. */
const PRESENTATION_PREVIEW_MAX_WIDTH = 240;

/** Maximum size of the preview of an image in bytes. */
const PRESENTATION_MAX_PREVIEW_SIZE = 512 * 1024;

/**
 * Accepted types of images, with the extension of their files. The browser converts the images
 * to WebP, except the ones that can't (Safari): they send PNG or JPEG.
 */
const PRESENTATION_IMAGE_EXTENSIONS = [
    "image/webp" => "webp",
    "image/png" => "png",
    "image/jpeg" => "jpg",
];

/**
 * Check the name of a presentation or of a folder. Unlike `sanitizeFileName()`,
 * it can contain slashes ("TCP/IP").
 *
 * @return string|false The trimmed name, or `false` if it is invalid.
 */
function sanitizePresentationName($name)
{
    if (!is_string($name)) {
        return false;
    }
    $name = trim($name);
    if ($name === "" || mb_strlen($name) > 255 || preg_match('/[\x00-\x1f\x7f]/', $name)) {
        return false;
    }
    return $name;
}

/**
 * Convert a row of table `presentation_folder` into PHP types.
 */
function formatPresentationFolder(array $row): array
{
    return [
        "id" => (int) $row["id"],
        "user" => (int) $row["user"],
        "parent" => $row["parent"] === null ? null : (int) $row["parent"],
        "name" => $row["name"],
    ];
}

/**
 * Convert a row of table `presentation` into PHP types.
 */
function formatPresentation(array $row): array
{
    return [
        "id" => (int) $row["id"],
        "user" => (int) $row["user"],
        "folder" => $row["folder"] === null ? null : (int) $row["folder"],
        "name" => $row["name"],
        "revision" => (int) $row["revision"],
        // JSON, or null (see `decodePresentationStyle()`).
        "style" => $row["style"] ?? null,
    ];
}

/**
 * Check the styles of a presentation sent by the browser. Their content is not checked:
 * the browser sanitizes them before using them (`sanitizeSlideStyle()`).
 *
 * @return string|null|false The JSON to store in the column `style` (`null` for the default
 * styles), or `false` if they are not a JSON object, or too large.
 */
function encodePresentationStyle($style)
{
    if (!is_array($style) || (count($style) > 0 && array_is_list($style))) {
        return false;
    }
    if (count($style) === 0) {
        return null;
    }
    $json = json_encode($style, JSON_UNESCAPED_UNICODE);
    return $json === false || strlen($json) > PRESENTATION_MAX_STYLE_SIZE ? false : $json;
}

/**
 * @param string|null $json Column `style` of table `presentation`.
 * @return object The styles, as an object (`{}` for the default ones), even in JSON.
 */
function decodePresentationStyle(?string $json): object
{
    $style = $json === null ? null : json_decode($json);
    return is_object($style) ? $style : new stdClass();
}

/**
 * All the folders of presentations of a user.
 *
 * @return array Folders (see `formatPresentationFolder()`) indexed by their ID.
 */
function listPresentationFolders(int $user): array
{
    global $DB;

    $stmt = $DB->query(
        "SELECT * FROM `{$DB->table("presentation_folder")}` WHERE `user` = ? ORDER BY `id`",
        $user
    );
    $folders = [];
    foreach ($stmt === false ? [] : $stmt->fetchAll() as $row) {
        $folder = formatPresentationFolder($row);
        $folders[$folder["id"]] = $folder;
    }
    return $folders;
}

/**
 * Find a folder of presentations that must belong to the current user.
 *
 * @param int $base Base of the error codes of the entrypoint (80600 for instance).
 * @param string $tag Name of the entrypoint, for the logs.
 * @return array|int The folder, or a negative error code:
 * `-(base + 2)` if it does not exist, `-(base + 3)` if it belongs to someone else.
 */
function resolvePresentationFolder(int $id, int $base, string $tag)
{
    global $DB;

    $stmt = $DB->query("SELECT * FROM `{$DB->table("presentation_folder")}` WHERE `id` = ?", $id);
    $row = $stmt === false ? false : $stmt->fetch();
    if ($row === false) {
        error_log("[$tag] Folder #$id does not exist.");
        return -($base + 2);
    }
    $folder = formatPresentationFolder($row);
    if ($folder["user"] !== $_SESSION["USER"]["id"]) {
        error_log("[$tag] User \"{$_SESSION["USER"]["login"]}\" is not the owner of folder #$id.");
        return -($base + 3);
    }
    return $folder;
}

/**
 * Find a presentation that must belong to the current user.
 * Same parameters and errors as `resolvePresentationFolder()`.
 *
 * @return array|int The presentation, or a negative error code.
 */
function resolvePresentation(int $id, int $base, string $tag)
{
    global $DB;

    $stmt = $DB->query("SELECT * FROM `{$DB->table("presentation")}` WHERE `id` = ?", $id);
    $row = $stmt === false ? false : $stmt->fetch();
    if ($row === false) {
        error_log("[$tag] Presentation #$id does not exist.");
        return -($base + 2);
    }
    $presentation = formatPresentation($row);
    if ($presentation["user"] !== $_SESSION["USER"]["id"]) {
        error_log("[$tag] User \"{$_SESSION["USER"]["login"]}\" is not the owner of presentation #$id.");
        return -($base + 3);
    }
    return $presentation;
}

/**
 * Delete a presentation with its slides. If it is the current activity of a class room,
 * this class room has no current activity anymore.
 * Caveat: call it inside a transaction, it runs several queries.
 *
 * @return string[] The paths of its images: give them to `deleteFileContent()` once the transaction
 * is committed (a rollback would not restore them).
 */
function deletePresentation(int $id): array
{
    global $DB;

    $stmt = $DB->query("SELECT * FROM `{$DB->table("presentation_image")}` WHERE `presentation` = ?", $id);
    $paths = array_merge(
        ...array_map(
            fn($row) => getPresentationImagePaths((int) $row["id"], $row["mime"]),
            $stmt === false ? [] : $stmt->fetchAll()
        )
    );

    $code = PRESENTATION_ACTIVITY_PREFIX . $id;
    $DB->query(
        "UPDATE `{$DB->table("class")}` SET `activity` = NULL WHERE `activity` = ? OR `activity` LIKE ?",
        $code,
        "$code/%"
    );
    $DB->query("DELETE FROM `{$DB->table("presentation")}` WHERE `id` = ?", $id);
    return $paths;
}

/** Maximum number of tags of a slide. */
const PRESENTATION_MAX_TAGS = 20;

/** Maximum length of a tag. */
const PRESENTATION_MAX_TAG_LENGTH = 32;

/**
 * Check the tags of a slide sent by the browser: uppercase letters (A-Z), digits and dashes.
 * The duplicates are removed (the order is kept).
 *
 * @return array|false The tags, or `false` if they are invalid.
 */
function parsePresentationSlideTags($tags)
{
    if (!is_array($tags) || !array_is_list($tags) || count($tags) > PRESENTATION_MAX_TAGS) {
        return false;
    }
    foreach ($tags as $tag) {
        if (!is_string($tag) || preg_match('/^[A-Z0-9-]{1,' . PRESENTATION_MAX_TAG_LENGTH . '}$/D', $tag) !== 1) {
            return false;
        }
    }
    return array_values(array_unique($tags));
}

/** Content of the column `tags` of table `presentation_slide`. */
function encodePresentationSlideTags(array $tags): string
{
    return implode(" ", $tags);
}

/** @return array The tags stored in the column `tags` of table `presentation_slide`. */
function decodePresentationSlideTags(string $tags): array
{
    return $tags === "" ? [] : explode(" ", $tags);
}

/**
 * The slides of a presentation, in order. Exactly one of `markdown` and `activity` is not `null`.
 *
 * @return array `Array<{ markdown: string | null, activity: string | null, enabled: bool, tags: string[] }>`
 */
function listPresentationSlides(int $presentation): array
{
    global $DB;

    $stmt = $DB->query(
        "SELECT `markdown`, `activity`, `enabled`, `tags` FROM `{$DB->table("presentation_slide")}`
         WHERE `presentation` = ? ORDER BY `position`, `id`",
        $presentation
    );
    if ($stmt === false) {
        return [];
    }
    // Same types as `parsePresentationSlides()`: the result is compared with its output.
    return array_map(
        fn($row) => [
            "markdown" => $row["markdown"],
            "activity" => $row["activity"],
            "enabled" => (int) $row["enabled"] !== 0,
            "tags" => decodePresentationSlideTags($row["tags"] ?? ""),
        ],
        $stmt->fetchAll()
    );
}

/**
 * Absolute path where the content of an image is stored.
 */
function getPresentationImagePath(int $id, string $mime): string
{
    $ext = PRESENTATION_IMAGE_EXTENSIONS[$mime] ?? "bin";
    return PRESENTATION_IMAGES_ROOT . "/" . getIdFolders($id) . ".$ext";
}

/**
 * Absolute path where the preview of an image is stored (WebP, at most
 * `PRESENTATION_PREVIEW_MAX_WIDTH` pixels wide).
 * Caveat: the images added before the previews existed have none: check that the file exists.
 */
function getPresentationPreviewPath(int $id): string
{
    return PRESENTATION_IMAGES_ROOT . "/" . getIdFolders($id) . ".preview.webp";
}

/**
 * The paths of the content of an image and of its preview (that may not exist),
 * to give to `deleteFileContent()` when the image is deleted.
 *
 * @return string[]
 */
function getPresentationImagePaths(int $id, string $mime): array
{
    return [getPresentationImagePath($id, $mime), getPresentationPreviewPath($id)];
}

/**
 * Find an image of the slides of a presentation that must belong to the current user.
 * Same parameters and errors as `resolvePresentationFolder()`.
 *
 * @return array|int `{ id: int, presentation: int, mime: string, size: int }`, or a negative error code.
 */
function resolvePresentationImage(int $id, int $base, string $tag)
{
    global $DB;

    $stmt = $DB->query(
        "SELECT `i`.*, `p`.`user` FROM `{$DB->table("presentation_image")}` AS `i`
         JOIN `{$DB->table("presentation")}` AS `p` ON `p`.`id` = `i`.`presentation`
         WHERE `i`.`id` = ?",
        $id
    );
    $row = $stmt === false ? false : $stmt->fetch();
    if ($row === false) {
        error_log("[$tag] Image #$id does not exist.");
        return -($base + 2);
    }
    if ((int) $row["user"] !== $_SESSION["USER"]["id"]) {
        error_log("[$tag] User \"{$_SESSION["USER"]["login"]}\" is not the owner of image #$id.");
        return -($base + 3);
    }
    return [
        "id" => (int) $row["id"],
        "presentation" => (int) $row["presentation"],
        "mime" => $row["mime"],
        "size" => (int) $row["size"],
    ];
}

/**
 * Decode the content of an image and of its optional preview, sent in base64
 * (attributes `data` and `preview` of the input).
 *
 * @return array|false `[string $content, ?string $preview]`, or `false` if they are invalid.
 */
function decodePresentationImageInput($input)
{
    $data = $input["data"] ?? null;
    $content = is_string($data) ? base64_decode($data, true) : false;
    $previewData = $input["preview"] ?? null;
    $preview = is_string($previewData) ? base64_decode($previewData, true) : null;
    if ($content === false || $content === "" || $preview === false || $preview === "") {
        return false;
    }
    return [$content, $preview];
}

/**
 * Check an image and its preview (see `decodePresentationImageInput()`).
 *
 * @param int $base Base of the error codes of the entrypoint (81000 for instance).
 * @param string $tag Name of the entrypoint, for the logs.
 * @return string|int The MIME type of the image, or a negative error code:
 * `-(base + 4)` if it is too large, `-(base + 5)` if its type is not accepted,
 * `-(base + 8)` if the preview is invalid (see `isValidPresentationPreview()`).
 */
function checkPresentationImage(string $content, ?string $preview, int $base, string $tag)
{
    $size = strlen($content);
    if ($size > PRESENTATION_MAX_IMAGE_SIZE) {
        error_log("[$tag] Image too large: $size bytes.");
        return -($base + 4);
    }
    $mime = @getimagesizefromstring($content)["mime"] ?? "";
    if (!isset(PRESENTATION_IMAGE_EXTENSIONS[$mime])) {
        error_log("[$tag] Invalid type of image: \"$mime\".");
        return -($base + 5);
    }
    if ($preview !== null && !isValidPresentationPreview($preview)) {
        error_log("[$tag] Invalid preview.");
        return -($base + 8);
    }
    return $mime;
}

/**
 * A preview must be a WebP image, at most `PRESENTATION_PREVIEW_MAX_WIDTH` pixels wide
 * and `PRESENTATION_MAX_PREVIEW_SIZE` bytes.
 */
function isValidPresentationPreview(string $preview): bool
{
    if (strlen($preview) > PRESENTATION_MAX_PREVIEW_SIZE) {
        return false;
    }
    $info = @getimagesizefromstring($preview);
    return $info !== false && $info["mime"] === "image/webp" && $info[0] <= PRESENTATION_PREVIEW_MAX_WIDTH;
}

/**
 * Write the content of an image and of its preview. Without preview, the previous one
 * (if any) is deleted: it would not match the image anymore.
 * Errors are logged.
 *
 * @return bool `false` if a file could not be written.
 */
function writePresentationImageFiles(int $id, string $mime, string $content, ?string $preview): bool
{
    $previewPath = getPresentationPreviewPath($id);
    $files = [getPresentationImagePath($id, $mime) => $content];
    if ($preview !== null) {
        $files[$previewPath] = $preview;
    } else {
        deleteFileContent($previewPath);
    }
    foreach ($files as $path => $bytes) {
        $dir = dirname($path);
        if ((!is_dir($dir) && !@mkdir($dir, 0775, true) && !is_dir($dir)) || @file_put_contents($path, $bytes) !== strlen($bytes)) {
            error_log("[presentation] Unable to write \"$path\".");
            return false;
        }
    }
    return true;
}

/**
 * The IDs of the images used in a markdown: `image:12` is the URL of image 12.
 *
 * @return int[]
 */
function getPresentationImageIds(string $markdown): array
{
    preg_match_all('/\bimage:(\d+)/', $markdown, $matches);
    return array_map("intval", $matches[1]);
}

/**
 * Is this image used by a (saved) slide of its presentation, or by its styles
 * (`url(image:12)` in the CSS of a page)?
 */
function isPresentationImageUsed(int $presentation, int $imageId): bool
{
    global $DB;

    foreach (listPresentationSlides($presentation) as $slide) {
        if (in_array($imageId, getPresentationImageIds($slide["markdown"] ?? ""), true)) {
            return true;
        }
    }
    $stmt = $DB->query(
        "SELECT `style` FROM `{$DB->table("presentation")}` WHERE `id` = ?",
        $presentation
    );
    $row = $stmt === false ? false : $stmt->fetch();
    $style = is_array($row) ? $row["style"] ?? "" : "";
    return in_array($imageId, getPresentationImageIds($style), true);
}

/**
 * Is this presentation (whatever its page) the current activity of a class room?
 *
 * @param string|null $activity Field `activity` of table `class`.
 */
function isCurrentPresentation(int $presentation, ?string $activity): bool
{
    $code = PRESENTATION_ACTIVITY_PREFIX . $presentation;
    return $activity !== null && ($activity === $code || str_starts_with($activity, "$code/"));
}

/**
 * The presentation broadcast to the students of a class room: its current activity
 * is `presentation/{id}/{page}` (or `presentation/{id}`).
 *
 * @param string|null $activity Field `activity` of table `class`.
 * @return int|null The ID of the presentation, or `null` if the activity is not a presentation.
 * Caveat: the presentation may not exist, nor belong to the owner of the class room.
 */
function getBroadcastPresentationId(?string $activity): ?int
{
    if ($activity === null) {
        return null;
    }
    $prefix = preg_quote(PRESENTATION_ACTIVITY_PREFIX, "#");
    return preg_match("#^$prefix(\d+)(/\d+)?$#", $activity, $matches) ? (int) $matches[1] : null;
}

/**
 * Replace the rows of table `presentation_slide`. Call it inside a transaction.
 *
 * @param array $slides See `listPresentationSlides()`.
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

/**
 * Is there already a presentation with this name in this folder of the current user?
 *
 * @param int|null $folder `null` for the root.
 */
function isPresentationNameUsed(?int $folder, string $name): bool
{
    global $DB;

    $stmt = $DB->query(
        "SELECT `name` FROM `{$DB->table("presentation")}` WHERE `user` = ? AND `folder` <=> ?",
        $_SESSION["USER"]["id"],
        $folder
    );
    // Compared in PHP: the collation of the database may ignore the case or the accents.
    foreach ($stmt === false ? [] : $stmt->fetchAll() as $row) {
        if ($row["name"] === $name) {
            return true;
        }
    }
    return false;
}

/**
 * Replace the IDs of the images in a markdown, or in the JSON of the styles (`image:12`).
 *
 * @param array $ids New IDs indexed by the old ones. The other images are left unchanged.
 */
function replacePresentationImageIds(string $text, array $ids): string
{
    return preg_replace_callback(
        '/\bimage:(\d+)/',
        fn($matches) => "image:" . ($ids[(int) $matches[1]] ?? $matches[1]),
        $text
    );
}

/**
 * Copy the content of an image, and its preview if it has one.
 * Errors are logged.
 *
 * @param string[] $written The paths of the files written are appended to it, to delete them
 * if something fails.
 * @return bool `false` if a file could not be copied.
 */
function copyPresentationImageFiles(int $from, int $to, string $mime, array &$written): bool
{
    $files = [getPresentationImagePath($from, $mime) => getPresentationImagePath($to, $mime)];
    if (is_file(getPresentationPreviewPath($from))) {
        $files[getPresentationPreviewPath($from)] = getPresentationPreviewPath($to);
    }
    foreach ($files as $source => $destination) {
        $dir = dirname($destination);
        if ((!is_dir($dir) && !@mkdir($dir, 0775, true) && !is_dir($dir)) || !@copy($source, $destination)) {
            error_log("[presentation] Unable to copy \"$source\" to \"$destination\".");
            return false;
        }
        $written[] = $destination;
    }
    return true;
}
