<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../activity.php";

$ROLE = "teacher";

/**
 * Save the Markdown notes of a class room owned by the current user (table `notes`).
 *
 * @param mixed $input
 * ```ts
 * {
 *   classroomCode: string // Field `code` of table `class`.
 *   content: string // Markdown.
 * }
 * ```
 * @return int
 * * 0: Notes saved.
 * * -50701: Invalid input.
 * * -50702: There is no class room with this code.
 * * -50703: You are not the owner of this class room.
 * * -50704: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $classroomCode = $input["classroomCode"] ?? null;
    $content = $input["content"] ?? null;
    if (!isNonEmptyString($classroomCode) || !is_string($content)) {
        error_log("[file/notes-set] Invalid input.");
        return -50701;
    }

    $class = findClassByCode($classroomCode);
    if ($class === false) {
        error_log("[file/notes-set] Class room \"$classroomCode\" does not exist.");
        return -50702;
    }

    $user = $_SESSION["USER"];
    if ($class["user"] !== $user["id"]) {
        error_log("[file/notes-set] User \"{$user["login"]}\" is not the owner of class room \"$classroomCode\".");
        return -50703;
    }

    try {
        $DB->query(
            "INSERT INTO `{$DB->table("notes")}` (`classroom`, `content`) VALUES (?, ?)
             ON DUPLICATE KEY UPDATE `content` = VALUES(`content`)",
            $class["id"],
            $content
        );
    } catch (Exception $exception) {
        error_log("[file/notes-set] Database error: " . $exception->getMessage());
        return -50704;
    }

    return 0;
}
