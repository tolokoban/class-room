<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../class.php";
require_once __DIR__ . "/../../../file.php";

$ROLE = "teacher";

/**
 * Rename a folder of the library of the current user, move it,
 * or mark it as private (or not). Only the given attributes are changed.
 *
 * @param mixed $input
 * ```ts
 * {
 *   folderId: number // Field `id` of table `folder`.
 *   name?: string
 *   parent?: number | null // New parent folder, or `null` to move it to the root.
 *   private?: boolean
 * }
 * ```
 * @return int
 * * 0: Folder updated.
 * * -51301: Invalid input.
 * * -51302: There is no folder with this ID (or with the ID `parent`).
 * * -51303: You are not the owner of this folder (or of the folder `parent`).
 * * -51304: There is already a file or a folder with this name in the target folder.
 * * -51305: A folder cannot be moved inside itself or one of its descendants.
 * * -51306: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $folderId = $input["folderId"] ?? null;
    $hasName = is_array($input) && array_key_exists("name", $input);
    $hasParent = is_array($input) && array_key_exists("parent", $input);
    $hasPrivate = is_array($input) && array_key_exists("private", $input);
    $name = $hasName ? sanitizeFileName($input["name"]) : null;
    $parent = $hasParent ? $input["parent"] : null;
    $private = $hasPrivate ? $input["private"] : null;
    if (
        !is_int($folderId)
        || $name === false
        || ($parent !== null && !is_int($parent))
        || ($hasPrivate && !is_bool($private))
    ) {
        error_log("[file/folder-update] Invalid input.");
        return -51301;
    }

    $folder = findFolder($folderId);
    if ($folder === false) {
        error_log("[file/folder-update] Folder #$folderId does not exist.");
        return -51302;
    }
    $user = $_SESSION["USER"];
    if ($folder["user"] !== $user["id"]) {
        error_log("[file/folder-update] User \"{$user["login"]}\" is not the owner of folder #$folderId.");
        return -51303;
    }

    $newName = $name ?? $folder["name"];
    $newParent = $hasParent ? $parent : $folder["parent"];
    if ($newParent !== null) {
        $target = findFolder($newParent);
        if ($target === false) {
            error_log("[file/folder-update] Folder #$newParent does not exist.");
            return -51302;
        }
        if ($target["user"] !== $user["id"]) {
            error_log("[file/folder-update] User \"{$user["login"]}\" is not the owner of folder #$newParent.");
            return -51303;
        }
        if (in_array($folderId, getFolderAncestors(listFolders($user["id"]), $newParent), true)) {
            error_log("[file/folder-update] Folder #$folderId cannot be moved inside itself.");
            return -51305;
        }
    }
    if (isLibraryNameUsed($user["id"], $newParent, $newName, $folderId)) {
        error_log("[file/folder-update] The name \"$newName\" is already used.");
        return -51304;
    }

    try {
        $DB->query(
            "UPDATE `{$DB->table("folder")}` SET `name` = ?, `parent` = ?, `private` = ? WHERE `id` = ?",
            $newName,
            $newParent,
            ($hasPrivate ? $private : $folder["private"]) ? 1 : 0,
            $folderId
        );
    } catch (Exception $exception) {
        if (isDuplicateKeyError($exception)) {
            return -51304;
        }
        error_log("[file/folder-update] Database error: " . $exception->getMessage());
        return -51306;
    }

    bumpFilesVersion($user["id"]);
    return 0;
}
