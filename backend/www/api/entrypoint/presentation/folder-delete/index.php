<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * Permanently delete a folder of presentations of the current user.
 * Its content is either moved to its parent folder (or to the root), or deleted too.
 * See `presentation/delete` for the presentations that are the current activity of a class room.
 *
 * @param mixed $input
 * ```ts
 * {
 *   folderId: number // Field `id` of table `presentation_folder`.
 *   // `true` to move the sub-folders and the presentations to the parent folder,
 *   // `false` to delete them, with all their descendants.
 *   keepContent: boolean
 * }
 * ```
 * @return int
 * * 0: Folder deleted.
 * * -80701: Invalid input.
 * * -80702: There is no folder with this ID.
 * * -80703: You are not the owner of this folder.
 * * -80704: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $folderId = $input["folderId"] ?? null;
    $keepContent = $input["keepContent"] ?? null;
    if (!is_int($folderId) || !is_bool($keepContent)) {
        error_log("[presentation/folder-delete] Invalid input.");
        return -80701;
    }
    $folder = resolvePresentationFolder($folderId, 80700, "presentation/folder-delete");
    if (is_int($folder)) {
        return $folder;
    }

    $images = [];
    $DB->begin();
    try {
        if ($keepContent) {
            moveFolderContent($folderId, $folder["parent"]);
        } else {
            $images = deleteFolderPresentations($folderId);
        }
        // The sub-folders that are still inside are deleted by cascade.
        $DB->query("DELETE FROM `{$DB->table("presentation_folder")}` WHERE `id` = ?", $folderId);
        $DB->commit();
    } catch (Exception $exception) {
        $DB->rollback();
        error_log("[presentation/folder-delete] Database error: " . $exception->getMessage());
        return -80704;
    }
    array_map("deleteFileContent", $images);
    return 0;
}

/**
 * Move the direct sub-folders and presentations of a folder to another one (`null` for the root).
 */
function moveFolderContent(int $folderId, ?int $target): void
{
    global $DB;

    $DB->query("UPDATE `{$DB->table("presentation_folder")}` SET `parent` = ? WHERE `parent` = ?", $target, $folderId);
    $DB->query("UPDATE `{$DB->table("presentation")}` SET `folder` = ? WHERE `folder` = ?", $target, $folderId);
}

/**
 * Delete the presentations of a folder and of all its descendants.
 *
 * @return string[] The paths of their images (see `deletePresentation()`).
 */
function deleteFolderPresentations(int $folderId): array
{
    global $DB;

    $user = $_SESSION["USER"]["id"];
    $images = [];
    $subtree = getFolderSubtree(listPresentationFolders($user), $folderId);
    $stmt = $DB->query("SELECT * FROM `{$DB->table("presentation")}` WHERE `user` = ? AND `folder` IS NOT NULL", $user);
    foreach ($stmt === false ? [] : $stmt->fetchAll() as $row) {
        $presentation = formatPresentation($row);
        if (isset($subtree[$presentation["folder"]])) {
            $images = [...$images, ...deletePresentation($presentation["id"])];
        }
    }
    return $images;
}
