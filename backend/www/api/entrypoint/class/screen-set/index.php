<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../activity.php";
require_once __DIR__ . "/../../../class.php";

$ROLE = "teacher";

/**
 * Start, refresh or stop the screen sharing of a class room owned by the current user.
 *
 * The teacher calls it with the same `screen` every 20 seconds or so (heartbeat):
 * after `SCREEN_TIMEOUT` seconds without a call, `class/screen-get` considers the sharing over.
 *
 * @param mixed $input
 * ```ts
 * {
 *   classroomCode: string // Field `code` of table `class`.
 *   // Room of the signaling server where the screen is shared (16 to 64 characters among
 *   // "A-Z a-z 0-9 _ -"), or `null` to stop the screen sharing.
 *   screen: string | null
 * }
 * ```
 * @return int
 * * 0: Screen sharing updated.
 * * -20501: Invalid input.
 * * -20502: There is no class room with this code.
 * * -20503: You are not the owner of this class room.
 * * -20504: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $classroomCode = $input["classroomCode"] ?? null;
    $screen = $input["screen"] ?? null;

    if (
        !isNonEmptyString($classroomCode)
        || ($screen !== null && (!is_string($screen) || !preg_match(SCREEN_ROOM_PATTERN, $screen)))
    ) {
        error_log("[class/screen-set] Invalid input.");
        return -20501;
    }

    $class = findClassByCode($classroomCode);
    if ($class === false) {
        error_log("[class/screen-set] Class room \"$classroomCode\" does not exist.");
        return -20502;
    }

    $user = $_SESSION["USER"];
    if ($class["user"] !== $user["id"]) {
        error_log("[class/screen-set] User \"{$user["login"]}\" is not the owner of class room \"$classroomCode\".");
        return -20503;
    }

    try {
        $stmt = $DB->query(
            "UPDATE `{$DB->table("class")}` SET `screen` = ?, `screen_heartbeat` = ? WHERE `id` = ?",
            $screen,
            $screen === null ? null : time(),
            $class["id"]
        );
    } catch (Exception $exception) {
        error_log("[class/screen-set] Database error: " . $exception->getMessage());
        return -20504;
    }

    if ($stmt === false) {
        error_log("[class/screen-set] Failed to update the screen sharing.");
        return -20504;
    }

    return 0;
}
