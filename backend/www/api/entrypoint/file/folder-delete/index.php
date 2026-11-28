<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../file.php";

$ROLE = "teacher";

/**
 * Permanently delete a folder of the library of the current user,
 * with all its sub-folders and files.
 *
 * @param mixed $input
 * ```ts
 * {
 *   folderId: number // Field `id` of table `folder`.
 * }
 * ```
 * @return int
 * * 0: Folder deleted.
 * * -51401: Invalid input.
 * * -51402: There is no folder with this ID.
 * * -51403: You are not the owner of this folder.
 * * -51404: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $folderId = $input["folderId"] ?? null;
    if (!is_int($folderId)) {
        error_log("[file/folder-delete] Invalid input.");
        return -51401;
    }

    $folder = findFolder($folderId);
    if ($folder === false) {
        error_log("[file/folder-delete] Folder #$folderId does not exist.");
        return -51402;
    }
    $user = $_SESSION["USER"];
    if ($folder["user"] !== $user["id"]) {
        error_log("[file/folder-delete] User \"{$user["login"]}\" is not the owner of folder #$folderId.");
        return -51403;
    }

    // The rows are deleted by cascade, but not the content of the files.
    $subtree = getFolderSubtree(listFolders($user["id"]), $folderId);
    $files = array_values(array_filter(
        listLibraryFiles($user["id"]),
        fn($file) => isset($subtree[$file["folder"]])
    ));

    try {
        deleteFolderUploads(array_keys($subtree), array_column($files, "id"));
        $stmt = $DB->query("DELETE FROM `{$DB->table("folder")}` WHERE `id` = ?", $folderId);
    } catch (Exception $exception) {
        error_log("[file/folder-delete] Database error: " . $exception->getMessage());
        return -51404;
    }
    if ($stmt === false) {
        error_log("[file/folder-delete] Failed to delete folder #$folderId.");
        return -51404;
    }

    foreach ($files as $file) {
        deleteFileContent(getFilePath($file["id"], $file["name"]));
    }
    bumpFilesVersion($user["id"]);
    return 0;
}
