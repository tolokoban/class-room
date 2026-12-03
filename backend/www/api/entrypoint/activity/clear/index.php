<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../activity.php";

$ROLE = "teacher";

/**
 * Delete the results of an activity of a class room owned by the current user.
 * If `activityCode` is missing, the results of ALL the activities of this
 * class room are deleted.
 * If `nickname` is given, only the result of this student is deleted
 * (it requires `activityCode`).
 *
 * @param mixed $input
 * ```ts
 * {
 *   classroomCode: string // Field `code` of table `class`.
 *   activityCode?: string
 *   nickname?: string // Only delete the result of this student.
 * }
 * ```
 * @return int
 * * 0: Deletion successful.
 * * -30301: Invalid input.
 * * -30302: There is no class room with this code.
 * * -30303: You are not the owner of this class room.
 * * -30304: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $classroomCode = $input["classroomCode"] ?? null;
    $activityCode = $input["activityCode"] ?? null;
    $nickname = $input["nickname"] ?? null;

    if (
        !isNonEmptyString($classroomCode)
        || ($activityCode !== null && !isNonEmptyString($activityCode))
        || ($nickname !== null && (!isNonEmptyString($nickname) || $activityCode === null))
    ) {
        error_log("[activity/clear] Invalid input.");
        return -30301;
    }

    $class = findClassByCode($classroomCode);
    if ($class === false) {
        error_log("[activity/clear] Class room \"$classroomCode\" does not exist.");
        return -30302;
    }

    $user = $_SESSION["USER"];
    if ($class["user"] !== $user["id"]) {
        error_log("[activity/clear] User \"{$user["login"]}\" is not the owner of class room \"$classroomCode\".");
        return -30303;
    }

    try {
        if ($activityCode === null) {
            $stmt = $DB->query(
                "DELETE FROM `{$DB->table("activity")}` WHERE `classroom` = ?",
                $class["id"]
            );
        } elseif ($nickname === null) {
            $stmt = $DB->query(
                "DELETE FROM `{$DB->table("activity")}` WHERE `classroom` = ? AND `code` = ?",
                $class["id"],
                $activityCode
            );
        } else {
            $stmt = $DB->query(
                "DELETE FROM `{$DB->table("activity")}` WHERE `classroom` = ? AND `code` = ? AND `nickname` = ?",
                $class["id"],
                $activityCode,
                trim($nickname)
            );
        }
    } catch (Exception $exception) {
        error_log("[activity/clear] Database error: " . $exception->getMessage());
        return -30304;
    }

    if ($stmt === false) {
        error_log("[activity/clear] Failed to delete the results.");
        return -30304;
    }

    return 0;
}
