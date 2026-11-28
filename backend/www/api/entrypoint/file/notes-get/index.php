<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../activity.php";

$ROLE = "teacher";

/**
 * Get the Markdown notes of a class room owned by the current user (table `notes`).
 *
 * @param mixed $input
 * ```ts
 * {
 *   classroomCode: string // Field `code` of table `class`.
 * }
 * ```
 * @return mixed In case of success, the Markdown content (`""` if there are no notes yet).
 * Otherwise:
 * * -50601: Invalid input.
 * * -50602: There is no class room with this code.
 * * -50603: You are not the owner of this class room.
 */
function entrypoint($input)
{
    global $DB;

    $classroomCode = $input["classroomCode"] ?? null;
    if (!isNonEmptyString($classroomCode)) {
        error_log("[file/notes-get] Invalid input.");
        return -50601;
    }

    $class = findClassByCode($classroomCode);
    if ($class === false) {
        error_log("[file/notes-get] Class room \"$classroomCode\" does not exist.");
        return -50602;
    }

    $user = $_SESSION["USER"];
    if ($class["user"] !== $user["id"]) {
        error_log("[file/notes-get] User \"{$user["login"]}\" is not the owner of class room \"$classroomCode\".");
        return -50603;
    }

    $stmt = $DB->query("SELECT `content` FROM `{$DB->table("notes")}` WHERE `classroom` = ?", $class["id"]);
    $row = $stmt === false ? false : $stmt->fetch();
    return $row === false ? "" : $row["content"];
}
