<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../file.php";

$ROLE = "teacher";

/**
 * Set the class rooms a folder of the library of the current user is assigned to
 * (it becomes visible in them, with all its descendants).
 * The previous assignments of this folder are replaced.
 *
 * @param mixed $input
 * ```ts
 * {
 *   folderId: number // Field `id` of table `folder`.
 *   classrooms: number[] // Fields `id` of table `class`.
 * }
 * ```
 * @return int
 * * 0: Assignments saved.
 * * -51501: Invalid input.
 * * -51502: There is no folder with this ID, or no class room with one of these IDs.
 * * -51503: You are not the owner of this folder or of one of these class rooms.
 * * -51504: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $folderId = $input["folderId"] ?? null;
    $classrooms = $input["classrooms"] ?? null;
    if (
        !is_int($folderId)
        || !is_array($classrooms)
        || !array_is_list($classrooms)
        || count(array_filter($classrooms, "is_int")) !== count($classrooms)
    ) {
        error_log("[file/folder-assign] Invalid input.");
        return -51501;
    }
    $classrooms = array_values(array_unique($classrooms));

    $folder = findFolder($folderId);
    if ($folder === false) {
        error_log("[file/folder-assign] Folder #$folderId does not exist.");
        return -51502;
    }
    $user = $_SESSION["USER"];
    if ($folder["user"] !== $user["id"]) {
        error_log("[file/folder-assign] User \"{$user["login"]}\" is not the owner of folder #$folderId.");
        return -51503;
    }
    foreach ($classrooms as $classroom) {
        $stmt = $DB->query("SELECT `user` FROM `{$DB->table("class")}` WHERE `id` = ?", $classroom);
        $row = $stmt === false ? false : $stmt->fetch();
        if ($row === false) {
            error_log("[file/folder-assign] Class room #$classroom does not exist.");
            return -51502;
        }
        if ((int) $row["user"] !== $user["id"]) {
            error_log("[file/folder-assign] User \"{$user["login"]}\" is not the owner of class room #$classroom.");
            return -51503;
        }
    }

    $DB->begin();
    try {
        $DB->query("DELETE FROM `{$DB->table("folder_assignment")}` WHERE `folder` = ?", $folderId);
        foreach ($classrooms as $classroom) {
            $DB->query(
                "INSERT INTO `{$DB->table("folder_assignment")}` (`folder`, `classroom`) VALUES (?, ?)",
                $folderId,
                $classroom
            );
        }
        $DB->commit();
    } catch (Exception $exception) {
        $DB->rollback();
        error_log("[file/folder-assign] Database error: " . $exception->getMessage());
        return -51504;
    }

    bumpFilesVersion($user["id"]);
    return 0;
}
