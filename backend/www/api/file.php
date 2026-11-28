<?php

require_once __DIR__ . "/db.php";
require_once __DIR__ . "/activity.php";

/**
 * File library of the teachers (tables `folder`, `folder_file`, `folder_assignment`
 * and `folder_upload`). See `frontend/PROMPT.md` for the rules of visibility.
 *
 * Their content is stored in `www/files/` (protected by a `.htaccess`).
 * To avoid having too many entries in one folder, the path is built from
 * the ID of the file, split in groups of two digits: no folder holds more
 * than 100 files and 100 subfolders.
 * For instance, the file `my-slides.odp` with ID 47211 is stored
 * in `files/04/72/11.odp`.
 */
const FILES_ROOT = __DIR__ . "/../files";

/**
 * The files are uploaded by chunks (table `folder_upload`):
 * `file/upload-init`, `file/upload-chunk` and `file/upload-complete`.
 * While being uploaded, the content is stored here, with the extension `.part`.
 */
const FILE_UPLOADS_ROOT = FILES_ROOT . "/uploads";

/** Maximum size (in bytes) of a file. */
const FILE_MAX_SIZE = 100 * 1024 * 1024;

/** Maximum size (in bytes) of a decoded chunk. */
const FILE_MAX_CHUNK_SIZE = 1024 * 1024;

/** Incomplete uploads are deleted after this number of seconds without any new chunk. */
const FILE_UPLOAD_TIMEOUT = 3600;

/**
 * Mime types sent with `Content-Disposition: inline` without any risk:
 * * the browser can display them in a tab (images, PDF, plain text, audio, video),
 * * or it cannot display them at all, and lets the application mapped to the type
 *   in its settings open them (Word, LibreOffice and PowerPoint documents).
 * Everything else (HTML, SVG, ...) is downloaded: displaying it inline
 * would run its scripts in the origin of the application.
 */
const INLINE_MIME_PATTERN = '#^(image/(png|jpeg|gif|webp|avif|bmp)|application/pdf|text/plain|audio/.+|video/.+'
    . '|application/(msword|vnd\.ms-excel|vnd\.ms-powerpoint)'
    . '|application/vnd\.openxmlformats-officedocument\.(wordprocessingml\.document|spreadsheetml\.sheet|presentationml\.presentation)'
    . '|application/vnd\.oasis\.opendocument\.(text|spreadsheet|presentation))$#';

/**
 * Absolute path where the content of a file is stored.
 *
 * @param int $id Field `id` of table `folder_file`.
 * @param string $name Field `name` of table `folder_file` (only the extension is used).
 */
function getFilePath(int $id, string $name): string
{
    return FILES_ROOT . "/" . getIdFolders($id) . "." . getFileExtension($name);
}

/**
 * Absolute path where the content of a file being uploaded is stored.
 *
 * @param int $id Field `id` of table `folder_upload`.
 */
function getFileUploadPath(int $id): string
{
    return FILE_UPLOADS_ROOT . "/" . getIdFolders($id) . ".part";
}

/**
 * An ID split in groups of two digits (at least 3 groups): "04/72/11" for 47211.
 */
function getIdFolders(int $id): string
{
    $digits = (string) $id;
    $length = max(6, strlen($digits) + strlen($digits) % 2);
    return implode("/", str_split(str_pad($digits, $length, "0", STR_PAD_LEFT), 2));
}

/**
 * Lowercase extension of a file name, with only `[a-z0-9]` characters.
 * Defaults to "bin" if there is no extension.
 */
function getFileExtension(string $name): string
{
    $extension = preg_replace('/[^a-z0-9]+/', "", strtolower(pathinfo($name, PATHINFO_EXTENSION)));
    return $extension === "" ? "bin" : substr($extension, 0, 16);
}

/**
 * Remove any folder from a file name and check it is valid.
 *
 * @return string|false The cleaned name, or `false` if it is invalid.
 */
function sanitizeFileName($name)
{
    if (!is_string($name)) {
        return false;
    }
    $parts = preg_split('#[/\\\\]#', $name);
    $name = trim(end($parts));
    if (
        $name === "" || $name === "." || $name === ".."
        || mb_strlen($name) > 255
        || preg_match('/[\x00-\x1f\x7f]/', $name)
    ) {
        return false;
    }
    return $name;
}

/**
 * Normalize a mime type given by the browser.
 * An invalid or missing type becomes "application/octet-stream".
 */
function normalizeMime($mime): string
{
    $mime = is_string($mime) ? strtolower(trim($mime)) : "";
    return preg_match('#^[a-z0-9!\#$&^_.+-]+/[a-z0-9!\#$&^_.+-]+$#', $mime) ? $mime : "application/octet-stream";
}

/**
 * @return array|false `["id", "user", "parent", "name", "private"]` (`parent` is `null`
 * for a root folder), or `false` if there is no folder with this ID.
 */
function findFolder(int $id)
{
    global $DB;

    $stmt = $DB->query("SELECT * FROM `{$DB->table("folder")}` WHERE `id` = ?", $id);
    $row = $stmt === false ? false : $stmt->fetch();
    return $row === false ? false : formatFolder($row);
}

/**
 * Convert a row of table `folder` into PHP types.
 */
function formatFolder(array $row): array
{
    return [
        "id" => (int) $row["id"],
        "user" => (int) $row["user"],
        "parent" => $row["parent"] === null ? null : (int) $row["parent"],
        "name" => $row["name"],
        "private" => (int) $row["private"] === 1,
    ];
}

/**
 * @return array|false `["id", "folder", "name", "size", "mime", "user"]`
 * where `user` is the owner of the file, or `false` if there is no file with this ID.
 */
function findLibraryFile(int $id)
{
    global $DB;

    $stmt = $DB->query(
        "SELECT `f`.`id`, `f`.`folder`, `f`.`name`, `f`.`size`, `f`.`mime`, `d`.`user`
         FROM `{$DB->table("folder_file")}` AS `f`
         JOIN `{$DB->table("folder")}` AS `d` ON `d`.`id` = `f`.`folder`
         WHERE `f`.`id` = ?",
        $id
    );
    $row = $stmt === false ? false : $stmt->fetch();
    return $row === false ? false : formatLibraryFile($row);
}

/**
 * Convert a row of table `folder_file` into PHP types (`user` is kept if present).
 */
function formatLibraryFile(array $row): array
{
    $file = [
        "id" => (int) $row["id"],
        "folder" => (int) $row["folder"],
        "name" => $row["name"],
        "size" => (int) $row["size"],
        "mime" => $row["mime"],
    ];
    if (isset($row["user"])) {
        $file["user"] = (int) $row["user"];
    }
    return $file;
}

/**
 * Is this name already used by a file or a sub-folder of a folder of the library of `$user`?
 * The comparison is case insensitive (collation of the database).
 * At the root (`$parent` is `null`), there can only be folders.
 *
 * @param int|null $exceptFolderId Folder to ignore (the one being renamed or moved).
 * @param int|null $exceptFileId File to ignore (the one being renamed, moved or replaced).
 */
function isLibraryNameUsed(
    int $user,
    ?int $parent,
    string $name,
    ?int $exceptFolderId = null,
    ?int $exceptFileId = null
): bool {
    global $DB;

    if ($parent === null) {
        $stmt = $DB->query(
            "SELECT 1 FROM `{$DB->table("folder")}`
             WHERE `user` = ? AND `parent` IS NULL AND `name` = ? AND `id` <> ?",
            $user,
            $name,
            $exceptFolderId ?? 0
        );
        return $stmt !== false && $stmt->fetch() !== false;
    }

    $stmt = $DB->query(
        "SELECT 1 FROM `{$DB->table("folder")}` WHERE `parent` = ? AND `name` = ? AND `id` <> ?
         UNION ALL
         SELECT 1 FROM `{$DB->table("folder_file")}` WHERE `folder` = ? AND `name` = ? AND `id` <> ?",
        $parent,
        $name,
        $exceptFolderId ?? 0,
        $parent,
        $name,
        $exceptFileId ?? 0
    );
    return $stmt !== false && $stmt->fetch() !== false;
}

/**
 * All the folders of the library of a user.
 *
 * @return array<int, array> Folders (see `formatFolder()`) indexed by their ID.
 */
function listFolders(int $user): array
{
    global $DB;

    $stmt = $DB->query("SELECT * FROM `{$DB->table("folder")}` WHERE `user` = ?", $user);
    $folders = [];
    foreach ($stmt === false ? [] : $stmt->fetchAll() as $row) {
        $folder = formatFolder($row);
        $folders[$folder["id"]] = $folder;
    }
    return $folders;
}

/**
 * All the files of the library of a user.
 *
 * @return array[] See `formatLibraryFile()` (without `user`).
 */
function listLibraryFiles(int $user): array
{
    global $DB;

    $stmt = $DB->query(
        "SELECT `f`.* FROM `{$DB->table("folder_file")}` AS `f`
         JOIN `{$DB->table("folder")}` AS `d` ON `d`.`id` = `f`.`folder`
         WHERE `d`.`user` = ?",
        $user
    );
    return array_map("formatLibraryFile", $stmt === false ? [] : $stmt->fetchAll());
}

/**
 * IDs of the folders directly assigned to a class room.
 *
 * @return array<int, true> The keys are the IDs.
 */
function getAssignedFolders(int $classroom): array
{
    global $DB;

    $stmt = $DB->query(
        "SELECT `folder` FROM `{$DB->table("folder_assignment")}` WHERE `classroom` = ?",
        $classroom
    );
    $ids = [];
    foreach ($stmt === false ? [] : $stmt->fetchAll() as $row) {
        $ids[(int) $row["folder"]] = true;
    }
    return $ids;
}

/**
 * The folders of a library as seen in a class room: the folders assigned to it
 * and their descendants. A folder appears only once, under its highest visible ancestor:
 * the highest assigned folders become roots (`parent` is `null`).
 * A folder is private if it is marked as private, or if one of its ancestors is.
 *
 * @param array<int, array> $folders See `listFolders()`.
 * @param array<int, true> $assigned See `getAssignedFolders()`.
 * @param bool $withPrivate If `false` (for the students), the private folders are removed.
 * @return array<int, array> `["id", "parent", "name", "private"]` indexed by ID.
 */
function getClassroomFolders(array $folders, array $assigned, bool $withPrivate): array
{
    $result = [];
    foreach ($folders as $id => $folder) {
        $chain = getFolderAncestors($folders, $id);
        $visibleIndex = null;
        foreach ($chain as $index => $ancestorId) {
            if (isset($assigned[$ancestorId])) {
                // Keep the highest one.
                $visibleIndex = $index;
            }
        }
        if ($visibleIndex === null) {
            continue;
        }
        $private = false;
        foreach ($chain as $ancestorId) {
            $private = $private || $folders[$ancestorId]["private"];
        }
        if ($private && !$withPrivate) {
            continue;
        }
        $result[$id] = [
            "id" => $id,
            // The highest visible folder becomes a root.
            "parent" => $visibleIndex === 0 ? null : $folder["parent"],
            "name" => $folder["name"],
            "private" => $private,
        ];
    }
    return $result;
}

/**
 * The IDs of a folder and its ancestors, from itself (index 0) to its root.
 *
 * @param array<int, array> $folders See `listFolders()`.
 * @return int[]
 */
function getFolderAncestors(array $folders, int $id): array
{
    $chain = [];
    $current = $id;
    // `count($folders)` prevents an infinite loop on a corrupted hierarchy.
    while ($current !== null && isset($folders[$current]) && count($chain) <= count($folders)) {
        $chain[] = $current;
        $current = $folders[$current]["parent"];
    }
    return $chain;
}

/**
 * The IDs of a folder and all its descendants.
 *
 * @param array<int, array> $folders See `listFolders()`.
 * @return array<int, true> The keys are the IDs.
 */
function getFolderSubtree(array $folders, int $id): array
{
    $subtree = [];
    foreach ($folders as $folderId => $_folder) {
        if (in_array($id, getFolderAncestors($folders, $folderId), true)) {
            $subtree[$folderId] = true;
        }
    }
    return $subtree;
}

/**
 * Check that the current user can read the library of a class room as it is seen in this
 * class room: the owner of the class room, or a student with a seat in it (`$computer`).
 *
 * @param int $base Base of the error codes of the entrypoint (`-51700` for instance):
 * `$base - 2` if the class room does not exist, `$base - 3` if the user cannot read it.
 * @return array|int `["class" => array, "isOwner" => bool]` (see `findClassByCode()`),
 * or a negative error code.
 */
function resolveClassroomReader(string $classroomCode, $computer, int $base, string $tag)
{
    $class = findClassByCode($classroomCode);
    if ($class === false) {
        error_log("[$tag] Class room \"$classroomCode\" does not exist.");
        return $base - 2;
    }
    $user = $_SESSION["USER"] ?? null;
    if ($user !== null && $class["user"] === $user["id"]) {
        return ["class" => $class, "isOwner" => true];
    }
    if (!isNonEmptyString($computer) || !hasSeat($class["id"], $computer)) {
        error_log("[$tag] This computer has no seat in class room \"$classroomCode\".");
        return $base - 3;
    }
    return ["class" => $class, "isOwner" => false];
}

/**
 * Has this computer a seat in this class room?
 */
function hasSeat(int $classroom, string $computer): bool
{
    global $DB;

    $stmt = $DB->query(
        "SELECT 1 FROM `{$DB->table("seat")}` WHERE `classroom` = ? AND `computer` = ?",
        $classroom,
        $computer
    );
    return $stmt !== false && $stmt->fetch() !== false;
}

/**
 * Tell the pages showing the library of a user that it has changed (see `file/version`).
 * Errors are only logged: the pages will be up to date at the next change.
 */
function bumpFilesVersion(int $user): void
{
    global $DB;

    try {
        $DB->query(
            "UPDATE `{$DB->table("user")}` SET `files_version` = `files_version` + 1 WHERE `id` = ?",
            $user
        );
    } catch (Exception $exception) {
        error_log("[file] Unable to update the version of the library: " . $exception->getMessage());
    }
}

/**
 * Delete the uploads in progress (rows and content) that target one of these folders
 * or replace one of these files, before the folders are deleted.
 *
 * @param int[] $folderIds
 * @param int[] $fileIds
 */
function deleteFolderUploads(array $folderIds, array $fileIds): void
{
    global $DB;

    $ids = [];
    foreach (array_chunk($folderIds, 500) as $chunk) {
        $marks = implode(",", array_fill(0, count($chunk), "?"));
        $stmt = $DB->query("SELECT `id` FROM `{$DB->table("folder_upload")}` WHERE `folder` IN ($marks)", ...$chunk);
        $ids = array_merge($ids, array_column($stmt === false ? [] : $stmt->fetchAll(), "id"));
    }
    foreach (array_chunk($fileIds, 500) as $chunk) {
        $marks = implode(",", array_fill(0, count($chunk), "?"));
        $stmt = $DB->query("SELECT `id` FROM `{$DB->table("folder_upload")}` WHERE `file` IN ($marks)", ...$chunk);
        $ids = array_merge($ids, array_column($stmt === false ? [] : $stmt->fetchAll(), "id"));
    }
    foreach (array_unique(array_map("intval", $ids)) as $id) {
        $DB->query("DELETE FROM `{$DB->table("folder_upload")}` WHERE `id` = ?", $id);
        deleteFileContent(getFileUploadPath($id));
    }
}

/**
 * Move the content of a file when its extension changes (the path depends on it).
 */
function renameFileContent(int $id, string $oldName, string $newName): bool
{
    $from = getFilePath($id, $oldName);
    $to = getFilePath($id, $newName);
    if ($from === $to || !is_file($from)) {
        return true;
    }
    if (!moveFileContent($from, $to)) {
        return false;
    }
    deleteFileContent($from);
    return true;
}

/**
 * Move a content (a complete upload) to its final path, creating the missing folders.
 * An existing file at `$to` is replaced.
 */
function moveFileContent(string $from, string $to): bool
{
    $dir = dirname($to);
    if (!is_dir($dir) && !@mkdir($dir, 0775, true) && !is_dir($dir)) {
        error_log("[file] Unable to create folder \"$dir\".");
        return false;
    }
    if (!@rename($from, $to)) {
        error_log("[file] Unable to rename \"$from\" into \"$to\".");
        return false;
    }
    return true;
}

/**
 * An upload in progress, if it belongs to the current user.
 *
 * @return array|false `["id", "user", "folder", "file", "name", "mime", "size", "received", "time"]`
 * (`folder` is `null` when a file is replaced, `file` is `null` for a new file),
 * or `false` if there is no such upload for the current user.
 */
function findOwnedFileUpload(int $id)
{
    global $DB;

    $stmt = $DB->query("SELECT * FROM `{$DB->table("folder_upload")}` WHERE `id` = ?", $id);
    $row = $stmt === false ? false : $stmt->fetch();
    $user = $_SESSION["USER"] ?? null;
    if ($row === false || $user === null || (int) $row["user"] !== $user["id"]) {
        return false;
    }

    return [
        "id" => (int) $row["id"],
        "user" => (int) $row["user"],
        "folder" => $row["folder"] === null ? null : (int) $row["folder"],
        "file" => $row["file"] === null ? null : (int) $row["file"],
        "name" => $row["name"],
        "mime" => $row["mime"],
        "size" => (int) $row["size"],
        "received" => (int) $row["received"],
        "time" => (int) $row["time"],
    ];
}

/**
 * Delete the uploads in progress that have not received any chunk
 * for `FILE_UPLOAD_TIMEOUT` seconds (rows and content).
 * There is no CRON: this function is called by `file/upload-init`.
 */
function collectFileUploadGarbage(): void
{
    global $DB;

    try {
        $stmt = $DB->query(
            "SELECT `id` FROM `{$DB->table("folder_upload")}` WHERE `time` < ?",
            time() - FILE_UPLOAD_TIMEOUT
        );
        $rows = $stmt === false ? [] : $stmt->fetchAll();
        foreach ($rows as $row) {
            $id = (int) $row["id"];
            $DB->query("DELETE FROM `{$DB->table("folder_upload")}` WHERE `id` = ?", $id);
            deleteFileContent(getFileUploadPath($id));
        }
        if (count($rows) > 0) {
            error_log("[file] " . count($rows) . " abandoned upload(s) deleted.");
        }
    } catch (Exception $exception) {
        error_log("[file] Garbage collection failed: " . $exception->getMessage());
    }
}

/**
 * Delete the content of a file, and the folders that become empty.
 */
function deleteFileContent(string $path): void
{
    if (is_file($path) && !@unlink($path)) {
        error_log("[file] Unable to delete \"$path\".");
        return;
    }
    $root = realpath(FILES_ROOT);
    $dir = realpath(dirname($path));
    // `rmdir()` fails on non empty folders.
    while ($root !== false && $dir !== false && $dir !== $root && str_starts_with($dir, $root) && @rmdir($dir)) {
        $dir = dirname($dir);
    }
}


/**
 * Value of the `Content-Disposition` header for a file called `$name`:
 * an ASCII fallback for old browsers, and the exact UTF-8 name (RFC 6266).
 */
function getContentDisposition(string $disposition, string $name): string
{
    $asciiName = preg_replace('/[^\x20-\x7e]|["\\\\]/u', "_", $name);
    return "$disposition; filename=\"$asciiName\"; filename*=UTF-8''" . rawurlencode($name);
}

/**
 * Send the content of a file to the browser and stop the script.
 * It is displayed in a tab only if its mime type is safe (see `INLINE_MIME_PATTERN`),
 * otherwise it is downloaded.
 * HTTP `Range` requests (a single range) are supported: without them, the videos cannot be seeked.
 */
function sendFileContent(string $path, string $name, string $mime): void
{
    $size = filesize($path);
    $disposition = preg_match(INLINE_MIME_PATTERN, $mime) ? "inline" : "attachment";
    header("Content-Type: $mime");
    header("Content-Disposition: " . getContentDisposition($disposition, $name));
    header("X-Content-Type-Options: nosniff");
    header("Content-Security-Policy: sandbox");
    header("Cache-Control: private, no-cache");
    header("Accept-Ranges: bytes");

    $range = parseRangeHeader($_SERVER["HTTP_RANGE"] ?? null, $size);
    if ($range === false) {
        http_response_code(416);
        header("Content-Range: bytes */$size");
        exit;
    }
    if ($range === null) {
        header("Content-Length: $size");
        readfile($path);
        exit;
    }

    [$start, $end] = $range;
    $length = $end - $start + 1;
    http_response_code(206);
    header("Content-Range: bytes $start-$end/$size");
    header("Content-Length: $length");
    $file = fopen($path, "rb");
    if ($file === false) {
        exit;
    }
    fseek($file, $start);
    while ($length > 0 && !feof($file)) {
        $data = fread($file, min(1024 * 1024, $length));
        if ($data === false) {
            break;
        }
        echo $data;
        $length -= strlen($data);
    }
    fclose($file);
    exit;
}

/**
 * Parse the value of a `Range` header (only one range is supported).
 *
 * @return array|false|null `[start, end]` (both included), `null` to send the whole file
 * (no header, or a header we do not support), or `false` if the range cannot be satisfied.
 */
function parseRangeHeader($header, int $size)
{
    if (!is_string($header) || !preg_match('/^bytes=(\d*)-(\d*)$/', trim($header), $matches)) {
        return null;
    }
    [, $from, $to] = $matches;
    if ($from === "" && $to === "") {
        return null;
    }
    if ($from === "") {
        // The last `$to` bytes.
        $length = (int) $to;
        if ($length === 0) {
            return false;
        }
        return [max(0, $size - $length), $size - 1];
    }
    $start = (int) $from;
    $end = $to === "" ? $size - 1 : min((int) $to, $size - 1);
    if ($start >= $size || $start > $end) {
        return false;
    }
    return [$start, $end];
}
