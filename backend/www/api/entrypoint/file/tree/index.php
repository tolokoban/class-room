<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../file.php";

$ROLE = "teacher";

/**
 * The whole file library of the current user (see `#/teacher/files`).
 * The folders and the files are not sorted.
 *
 * @param null $input Ignored.
 * @return mixed
 * ```ts
 * {
 *   folders: Array<{
 *     id: number
 *     parent: number | null // `null` for a root folder.
 *     name: string
 *     private: boolean // Marked as private (not inherited from its ancestors).
 *     classrooms: number[] // IDs of the class rooms it is assigned to (not inherited).
 *   }>
 *   files: Array<{
 *     id: number
 *     folder: number
 *     name: string
 *     size: number // In bytes.
 *     mime: string
 *   }>
 * }
 * ```
 */
function entrypoint($input)
{
    global $DB;

    $user = $_SESSION["USER"];
    $stmt = $DB->query(
        "SELECT `a`.`folder`, `a`.`classroom` FROM `{$DB->table("folder_assignment")}` AS `a`
         JOIN `{$DB->table("folder")}` AS `f` ON `f`.`id` = `a`.`folder`
         WHERE `f`.`user` = ?",
        $user["id"]
    );
    $assignments = [];
    foreach ($stmt === false ? [] : $stmt->fetchAll() as $row) {
        $assignments[(int) $row["folder"]][] = (int) $row["classroom"];
    }

    $folders = [];
    foreach (listFolders($user["id"]) as $id => $folder) {
        $folders[] = [
            "id" => $id,
            "parent" => $folder["parent"],
            "name" => $folder["name"],
            "private" => $folder["private"],
            "classrooms" => $assignments[$id] ?? [],
        ];
    }

    return ["folders" => $folders, "files" => listLibraryFiles($user["id"])];
}
