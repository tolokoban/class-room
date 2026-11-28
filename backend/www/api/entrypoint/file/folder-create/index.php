<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../class.php";
require_once __DIR__ . "/../../../file.php";

$ROLE = "teacher";

/**
 * Create a folder in the library of the current user.
 *
 * @param mixed $input
 * ```ts
 * {
 *   parent: number | null // Field `id` of table `folder`, or `null` for a root folder.
 *   name: string
 * }
 * ```
 * @return mixed In case of success: `{ folderId: number }`. Otherwise:
 * * -51201: Invalid input.
 * * -51202: There is no folder with the ID `parent`.
 * * -51203: You are not the owner of the folder `parent`.
 * * -51204: There is already a file or a folder with this name in the folder `parent`.
 * * -51205: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $parent = $input["parent"] ?? null;
    $name = sanitizeFileName($input["name"] ?? null);
    if (!is_array($input) || !array_key_exists("parent", $input) || ($parent !== null && !is_int($parent)) || $name === false) {
        error_log("[file/folder-create] Invalid input.");
        return -51201;
    }

    $user = $_SESSION["USER"];
    if ($parent !== null) {
        $folder = findFolder($parent);
        if ($folder === false) {
            error_log("[file/folder-create] Folder #$parent does not exist.");
            return -51202;
        }
        if ($folder["user"] !== $user["id"]) {
            error_log("[file/folder-create] User \"{$user["login"]}\" is not the owner of folder #$parent.");
            return -51203;
        }
    }

    if (isLibraryNameUsed($user["id"], $parent, $name)) {
        error_log("[file/folder-create] The name \"$name\" is already used.");
        return -51204;
    }

    try {
        $DB->query(
            "INSERT INTO `{$DB->table("folder")}` (`user`, `parent`, `name`, `private`) VALUES (?, ?, ?, 0)",
            $user["id"],
            $parent,
            $name
        );
        $folderId = (int) $DB->lastId();
    } catch (Exception $exception) {
        if (isDuplicateKeyError($exception)) {
            return -51204;
        }
        error_log("[file/folder-create] Database error: " . $exception->getMessage());
        return -51205;
    }

    bumpFilesVersion($user["id"]);
    return ["folderId" => $folderId];
}
