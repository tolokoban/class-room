<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../activity.php";
require_once __DIR__ . "/../../../class.php";

$ROLE = "";

/**
 * Get the room of the signaling server where the teacher of a class room shares their screen.
 *
 * @param mixed $input
 * ```ts
 * {
 *   classroomCode: string // Field `code` of table `class`.
 * }
 * ```
 * @return mixed In case of success, the room id (`string`), or `null` if there is no screen sharing
 * (or if the teacher has not sent a heartbeat for `SCREEN_TIMEOUT` seconds). Otherwise:
 * * -20601: Invalid input.
 * * -20602: There is no class room with this code.
 */
function entrypoint($input)
{
    global $DB;

    $classroomCode = $input["classroomCode"] ?? null;

    if (!isNonEmptyString($classroomCode)) {
        error_log("[class/screen-get] Invalid input.");
        return -20601;
    }

    $class = findClassByCode($classroomCode);
    if ($class === false) {
        error_log("[class/screen-get] Class room \"$classroomCode\" does not exist.");
        return -20602;
    }

    $stmt = $DB->query(
        "SELECT `screen`, `screen_heartbeat` FROM `{$DB->table("class")}` WHERE `id` = ?",
        $class["id"]
    );
    $row = $stmt === false ? false : $stmt->fetch();
    if ($row === false || $row["screen"] === null || $row["screen_heartbeat"] === null) {
        return null;
    }
    if (time() - (int) $row["screen_heartbeat"] > SCREEN_TIMEOUT) {
        return null;
    }

    return $row["screen"];
}
