<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../access.php";

$ROLE = "teacher";

/**
 * Create a temporary access to an activity (table `access`), owned by the current user.
 * The link to give is `#/access/{id}`.
 *
 * @param mixed $input
 * ```ts
 * {
 *   title: string // Short title, for the teacher to remember the purpose of this access (not empty).
 *   activity: string // Code of the activity, e.g. "security/cypher/vigenere" (no written production).
 *   password: string // Password to type to open the access (not empty).
 *   days: number // Number of days of validity, from now (between 1 and 365).
 * }
 * ```
 * @return mixed In case of success, the ID of the new access (string of 32 hexadecimal chars). Otherwise:
 * * -70101: Invalid input.
 * * -70102: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $title = $input["title"] ?? null;
    $activity = $input["activity"] ?? null;
    $password = $input["password"] ?? null;
    $days = $input["days"] ?? null;

    if (
        !is_string($title) || trim($title) === "" || mb_strlen(trim($title)) > 255
        || !isShareableActivityCode($activity)
        || !is_string($password) || $password === ""
        || !isAccessDays($days)
    ) {
        error_log("[access/add] Invalid input.");
        return -70101;
    }

    $user = $_SESSION["USER"];
    $id = bin2hex(random_bytes(16));
    try {
        $stmt = $DB->query(
            "INSERT INTO `{$DB->table("access")}` (`id`, `user`, `title`, `activity`, `password`, `expiration`)
             VALUES (?, ?, ?, ?, ?, ?)",
            $id,
            $user["id"],
            trim($title),
            $activity,
            password_hash($password, PASSWORD_DEFAULT),
            time() + $days * ACCESS_SECONDS_PER_DAY
        );
    } catch (Exception $exception) {
        error_log("[access/add] Database error: " . $exception->getMessage());
        return -70102;
    }

    if ($stmt === false) {
        error_log("[access/add] Failed to insert the new access.");
        return -70102;
    }

    return $id;
}
