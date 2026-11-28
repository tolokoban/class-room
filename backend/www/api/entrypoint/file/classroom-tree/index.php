<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../file.php";

$ROLE = "";

/**
 * The file library of the owner of a class room, as it is seen in this class room
 * (see `#/student/[classroom]/files`): the folders assigned to it and their descendants.
 * The highest assigned folders are the roots (`parent` is `null`).
 *
 * The students only see the folders that are not private (nor any of their ancestors).
 * The owner of the class room also sees the private ones (with `private: true`).
 *
 * @param mixed $input
 * ```ts
 * {
 *   classroomCode: string // Field `code` of table `class`.
 *   computer?: string // Unique identifier of the student's computer (not needed for the owner).
 * }
 * ```
 * @return mixed In case of success:
 * ```ts
 * {
 *   folders: Array<{
 *     id: number
 *     parent: number | null
 *     name: string
 *     private: boolean // Private, or inside a private folder.
 *   }>
 *   files: Array<{ id: number, folder: number, name: string, size: number, mime: string }>
 * }
 * ```
 * Otherwise:
 * * -51701: Invalid input.
 * * -51702: There is no class room with this code.
 * * -51703: You are not the owner of this class room, and this computer has no seat in it.
 */
function entrypoint($input)
{
    $classroomCode = $input["classroomCode"] ?? null;
    $computer = $input["computer"] ?? null;
    if (!isNonEmptyString($classroomCode) || ($computer !== null && !is_string($computer))) {
        error_log("[file/classroom-tree] Invalid input.");
        return -51701;
    }

    $reader = resolveClassroomReader($classroomCode, $computer, -51700, "file/classroom-tree");
    if (is_int($reader)) {
        return $reader;
    }

    $owner = $reader["class"]["user"];
    $folders = getClassroomFolders(
        listFolders($owner),
        getAssignedFolders($reader["class"]["id"]),
        $reader["isOwner"]
    );
    $files = array_values(array_filter(
        listLibraryFiles($owner),
        fn($file) => isset($folders[$file["folder"]])
    ));

    return ["folders" => array_values($folders), "files" => $files];
}
