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

/** An image is deleted when no slide has used it for this duration (in seconds). */
const PRESENTATION_UNUSED_IMAGE_TIMEOUT = 24 * 3600;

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
    ];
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
    $paths = array_map(
        fn($row) => getPresentationImagePath((int) $row["id"], $row["mime"]),
        $stmt === false ? [] : $stmt->fetchAll()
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

/**
 * The slides of a presentation, in order. Exactly one of `markdown` and `activity` is not `null`.
 *
 * @return array `Array<{ markdown: string | null, activity: string | null }>`
 */
function listPresentationSlides(int $presentation): array
{
    global $DB;

    $stmt = $DB->query(
        "SELECT `markdown`, `activity` FROM `{$DB->table("presentation_slide")}`
         WHERE `presentation` = ? ORDER BY `position`, `id`",
        $presentation
    );
    return $stmt === false ? [] : $stmt->fetchAll();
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
 * Find the images that the slides do not use anymore (they will be deleted 24 hours later),
 * and the ones that are used again. An image is used if `image:{id}` is in the markdown of a slide.
 *
 * @param array $slides See `listPresentationSlides()`.
 */
function markUnusedPresentationImages(int $presentation, array $slides): void
{
    global $DB;

    $used = [];
    foreach ($slides as $slide) {
        preg_match_all('/\bimage:(\d+)/', $slide["markdown"] ?? "", $matches);
        foreach ($matches[1] as $id) {
            $used[(int) $id] = true;
        }
    }
    $table = $DB->table("presentation_image");
    $stmt = $DB->query("SELECT `id`, `unused_since` FROM `$table` WHERE `presentation` = ?", $presentation);
    foreach ($stmt === false ? [] : $stmt->fetchAll() as $row) {
        $isUsed = isset($used[(int) $row["id"]]);
        if ($isUsed && $row["unused_since"] !== null) {
            $DB->query("UPDATE `$table` SET `unused_since` = NULL WHERE `id` = ?", $row["id"]);
        } elseif (!$isUsed && $row["unused_since"] === null) {
            $DB->query("UPDATE `$table` SET `unused_since` = ? WHERE `id` = ?", time(), $row["id"]);
        }
    }
}

/**
 * Delete the images (of all the presentations) that are not used since 24 hours.
 * There is no scheduled task on the server: it is called by some entrypoints.
 * Errors are only logged.
 */
function collectPresentationGarbage(): void
{
    global $DB;

    $table = $DB->table("presentation_image");
    $limit = time() - PRESENTATION_UNUSED_IMAGE_TIMEOUT;
    try {
        $stmt = $DB->query("SELECT `id`, `mime` FROM `$table` WHERE `unused_since` < ?", $limit);
        foreach ($stmt === false ? [] : $stmt->fetchAll() as $row) {
            // Check it again: it may be used again since the previous query.
            $deletion = $DB->query("DELETE FROM `$table` WHERE `id` = ? AND `unused_since` < ?", $row["id"], $limit);
            if ($deletion !== false && $deletion->rowCount() > 0) {
                deleteFileContent(getPresentationImagePath((int) $row["id"], $row["mime"]));
            }
        }
    } catch (Exception $exception) {
        error_log("[presentation] Garbage collection failed: " . $exception->getMessage());
    }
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
