<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * Rename a folder of presentations of the current user, or move it.
 * Only the given attributes are changed.
 *
 * @param mixed $input
 * ```ts
 * {
 *   folderId: number // Field `id` of table `presentation_folder`.
 *   name?: string
 *   parent?: number | null // New parent folder, or `null` to move it to the root.
 * }
 * ```
 * @return int
 * * 0: Folder updated.
 * * -80601: Invalid input.
 * * -80602: There is no folder with this ID (or with the ID `parent`).
 * * -80603: You are not the owner of this folder (or of the folder `parent`).
 * * -80604: A folder cannot be moved inside itself or one of its descendants.
 * * -80605: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $folderId = $input["folderId"] ?? null;
    $hasName = is_array($input) && array_key_exists("name", $input);
    $hasParent = is_array($input) && array_key_exists("parent", $input);
    $name = $hasName ? sanitizePresentationName($input["name"]) : null;
    $parent = $hasParent ? $input["parent"] : null;
    if (!is_int($folderId) || $name === false || ($parent !== null && !is_int($parent))) {
        error_log("[presentation/folder-update] Invalid input.");
        return -80601;
    }

    $folder = resolvePresentationFolder($folderId, 80600, "presentation/folder-update");
    if (is_int($folder)) {
        return $folder;
    }
    if ($parent !== null) {
        $target = resolvePresentationFolder($parent, 80600, "presentation/folder-update");
        if (is_int($target)) {
            return $target;
        }
        $folders = listPresentationFolders($_SESSION["USER"]["id"]);
        if (in_array($folderId, getFolderAncestors($folders, $parent), true)) {
            error_log("[presentation/folder-update] Folder #$folderId cannot be moved inside itself.");
            return -80604;
        }
    }

    try {
        $DB->query(
            "UPDATE `{$DB->table("presentation_folder")}` SET `name` = ?, `parent` = ? WHERE `id` = ?",
            $name ?? $folder["name"],
            $hasParent ? $parent : $folder["parent"],
            $folderId
        );
    } catch (Exception $exception) {
        error_log("[presentation/folder-update] Database error: " . $exception->getMessage());
        return -80605;
    }
    return 0;
}
