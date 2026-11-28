<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../file.php";

$ROLE = "";

/**
 * Version of a file library: it changes each time something changes in it
 * (folders, files, assignments). The pages showing a library poll it, and reload
 * the library only when the version has changed.
 *
 * Without `classroomCode`, it is the library of the current user (a teacher).
 * With it, the library of the owner of the class room, which can be read by its owner
 * or by a student with a seat in it (`computer`).
 *
 * @param mixed $input
 * ```ts
 * {
 *   classroomCode?: string // Field `code` of table `class`.
 *   computer?: string // Unique identifier of the student's computer.
 * }
 * ```
 * @return mixed In case of success, the version (a number). Otherwise:
 * * -51801: Invalid input.
 * * -51802: There is no class room with this code.
 * * -51803: You are not allowed to read this library.
 */
function entrypoint($input)
{
    global $DB;

    $classroomCode = $input["classroomCode"] ?? null;
    $computer = $input["computer"] ?? null;
    if (
        ($classroomCode !== null && !isNonEmptyString($classroomCode))
        || ($computer !== null && !is_string($computer))
    ) {
        error_log("[file/version] Invalid input.");
        return -51801;
    }

    if ($classroomCode === null) {
        $user = $_SESSION["USER"] ?? null;
        if ($user === null) {
            error_log("[file/version] Nobody is logged in.");
            return -51803;
        }
        $owner = $user["id"];
    } else {
        $reader = resolveClassroomReader($classroomCode, $computer, -51800, "file/version");
        if (is_int($reader)) {
            return $reader;
        }
        $owner = $reader["class"]["user"];
    }

    $stmt = $DB->query("SELECT `files_version` FROM `{$DB->table("user")}` WHERE `id` = ?", $owner);
    $row = $stmt === false ? false : $stmt->fetch();
    return $row === false ? 0 : (int) $row["files_version"];
}
