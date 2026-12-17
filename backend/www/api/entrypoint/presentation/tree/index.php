<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * All the presentations of the current user, with their folders.
 *
 * @param mixed $input Ignored.
 * @return array
 * ```ts
 * {
 *   folders: Array<{ id: number, parent: number | null, name: string }>
 *   // `folder` is `null` for a presentation at the root.
 *   presentations: Array<{ id: number, folder: number | null, name: string, slideCount: number }>
 * }
 * ```
 */
function entrypoint($input)
{
    global $DB;

    collectPresentationGarbage();
    $user = $_SESSION["USER"]["id"];
    $stmt = $DB->query(
        "SELECT `p`.*, (
            SELECT COUNT(*) FROM `{$DB->table("presentation_slide")}` AS `s` WHERE `s`.`presentation` = `p`.`id`
         ) AS `slide_count`
         FROM `{$DB->table("presentation")}` AS `p` WHERE `p`.`user` = ? ORDER BY `p`.`id`",
        $user
    );
    return [
        "folders" => array_map(
            fn($folder) => ["id" => $folder["id"], "parent" => $folder["parent"], "name" => $folder["name"]],
            array_values(listPresentationFolders($user))
        ),
        "presentations" => array_map(
            fn($row) => [
                "id" => (int) $row["id"],
                "folder" => $row["folder"] === null ? null : (int) $row["folder"],
                "name" => $row["name"],
                "slideCount" => (int) $row["slide_count"],
            ],
            $stmt === false ? [] : $stmt->fetchAll()
        ),
    ];
}
