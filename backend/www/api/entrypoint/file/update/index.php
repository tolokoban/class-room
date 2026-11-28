<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../class.php";
require_once __DIR__ . "/../../../file.php";

$ROLE = "teacher";

/**
 * Rename a file of the library of the current user, or move it to another folder.
 * Only the given attributes are changed. To replace its content, see `file/upload-init`.
 *
 * @param mixed $input
 * ```ts
 * {
 *   fileId: number // Field `id` of table `folder_file`.
 *   name?: string
 *   folder?: number // Field `id` of table `folder`.
 * }
 * ```
 * @return int
 * * 0: File updated.
 * * -51601: Invalid input.
 * * -51602: There is no file with this ID (or no folder with the ID `folder`).
 * * -51603: You are not the owner of this file (or of the folder `folder`).
 * * -51604: There is already a file or a folder with this name in the target folder.
 * * -51605: Database error, or unable to rename the content (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $fileId = $input["fileId"] ?? null;
    $hasName = is_array($input) && array_key_exists("name", $input);
    $name = $hasName ? sanitizeFileName($input["name"]) : null;
    $folderId = $input["folder"] ?? null;
    if (!is_int($fileId) || $name === false || ($folderId !== null && !is_int($folderId))) {
        error_log("[file/update] Invalid input.");
        return -51601;
    }

    $file = findLibraryFile($fileId);
    if ($file === false) {
        error_log("[file/update] File #$fileId does not exist.");
        return -51602;
    }
    $user = $_SESSION["USER"];
    if ($file["user"] !== $user["id"]) {
        error_log("[file/update] User \"{$user["login"]}\" is not the owner of file #$fileId.");
        return -51603;
    }
    if ($folderId !== null) {
        $folder = findFolder($folderId);
        if ($folder === false) {
            error_log("[file/update] Folder #$folderId does not exist.");
            return -51602;
        }
        if ($folder["user"] !== $user["id"]) {
            error_log("[file/update] User \"{$user["login"]}\" is not the owner of folder #$folderId.");
            return -51603;
        }
    }

    $newName = $name ?? $file["name"];
    $newFolder = $folderId ?? $file["folder"];
    if (isLibraryNameUsed($user["id"], $newFolder, $newName, null, $fileId)) {
        error_log("[file/update] The name \"$newName\" is already used in folder #$newFolder.");
        return -51604;
    }

    $DB->begin();
    try {
        $DB->query(
            "UPDATE `{$DB->table("folder_file")}` SET `name` = ?, `folder` = ? WHERE `id` = ?",
            $newName,
            $newFolder,
            $fileId
        );
    } catch (Exception $exception) {
        $DB->rollback();
        if (isDuplicateKeyError($exception)) {
            return -51604;
        }
        error_log("[file/update] Database error: " . $exception->getMessage());
        return -51605;
    }
    // The path of the content depends on the extension of the name.
    if (!renameFileContent($fileId, $file["name"], $newName)) {
        $DB->rollback();
        return -51605;
    }
    $DB->commit();

    bumpFilesVersion($user["id"]);
    return 0;
}
