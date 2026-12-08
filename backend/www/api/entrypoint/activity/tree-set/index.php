<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../activity.php";

$ROLE = "teacher";

/** For instance "AI" or "security/cypher". */
const FOLDER_PATH_PATTERN = '#^[A-Za-z0-9_-]+(/[A-Za-z0-9_-]+)*$#';

/** More folders than that is certainly an error. */
const MAX_EXPANDED_FOLDERS = 1000;

/**
 * Save the folders of the tree of activities that are expanded in a class room
 * owned by the current user (table `activity_tree`).
 *
 * @param mixed $input
 * ```ts
 * {
 *   classroomCode: string // Field `code` of table `class`.
 *   // Paths of the expanded folders, made of letters, digits, "_" and "-"
 *   // separated by "/" (for instance "security/cypher").
 *   expanded: string[]
 * }
 * ```
 * @return int
 * * 0: Expanded folders saved.
 * * -30801: Invalid input.
 * * -30802: There is no class room with this code.
 * * -30803: You are not the owner of this class room.
 * * -30804: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $classroomCode = $input["classroomCode"] ?? null;
    $expanded = $input["expanded"] ?? null;
    if (!isNonEmptyString($classroomCode) || !isFolderPathList($expanded)) {
        error_log("[activity/tree-set] Invalid input.");
        return -30801;
    }

    $class = findClassByCode($classroomCode);
    if ($class === false) {
        error_log("[activity/tree-set] Class room \"$classroomCode\" does not exist.");
        return -30802;
    }

    $user = $_SESSION["USER"];
    if ($class["user"] !== $user["id"]) {
        error_log("[activity/tree-set] User \"{$user["login"]}\" is not the owner of class room \"$classroomCode\".");
        return -30803;
    }

    try {
        $DB->query(
            "INSERT INTO `{$DB->table("activity_tree")}` (`classroom`, `expanded`) VALUES (?, ?)
             ON DUPLICATE KEY UPDATE `expanded` = VALUES(`expanded`)",
            $class["id"],
            json_encode(array_values(array_unique($expanded)))
        );
    } catch (Exception $exception) {
        error_log("[activity/tree-set] Database error: " . $exception->getMessage());
        return -30804;
    }

    return 0;
}

/**
 * Is `$value` a list (not an associative array) of at most `MAX_EXPANDED_FOLDERS`
 * folder paths matching `FOLDER_PATH_PATTERN`?
 */
function isFolderPathList($value): bool
{
    if (!is_array($value) || !array_is_list($value) || count($value) > MAX_EXPANDED_FOLDERS) {
        return false;
    }
    foreach ($value as $path) {
        if (!is_string($path) || !preg_match(FOLDER_PATH_PATTERN, $path)) {
            return false;
        }
    }
    return true;
}
