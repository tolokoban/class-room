<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../activity.php";

$ROLE = "teacher";

/**
 * Get the folders of the tree of activities that are expanded in a class room
 * owned by the current user (table `activity_tree`).
 *
 * @param mixed $input
 * ```ts
 * {
 *   classroomCode: string // Field `code` of table `class`.
 * }
 * ```
 * @return mixed In case of success, the paths of the expanded folders (`string[]`),
 * empty if they are all collapsed. Otherwise:
 * * -30701: Invalid input.
 * * -30702: There is no class room with this code.
 * * -30703: You are not the owner of this class room.
 */
function entrypoint($input)
{
    global $DB;

    $classroomCode = $input["classroomCode"] ?? null;
    if (!isNonEmptyString($classroomCode)) {
        error_log("[activity/tree-get] Invalid input.");
        return -30701;
    }

    $class = findClassByCode($classroomCode);
    if ($class === false) {
        error_log("[activity/tree-get] Class room \"$classroomCode\" does not exist.");
        return -30702;
    }

    $user = $_SESSION["USER"];
    if ($class["user"] !== $user["id"]) {
        error_log("[activity/tree-get] User \"{$user["login"]}\" is not the owner of class room \"$classroomCode\".");
        return -30703;
    }

    $stmt = $DB->query("SELECT `expanded` FROM `{$DB->table("activity_tree")}` WHERE `classroom` = ?", $class["id"]);
    $row = $stmt === false ? false : $stmt->fetch();
    if ($row === false) {
        return [];
    }

    // A corrupted value is considered as "all collapsed".
    $expanded = json_decode($row["expanded"], true);
    return is_array($expanded) ? array_values(array_filter($expanded, "is_string")) : [];
}
