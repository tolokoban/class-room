<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../access.php";

$ROLE = "teacher";

/**
 * Set the expiration of a temporary access owned by the current user
 * to a number of days from now (it also works for an expired access).
 *
 * @param mixed $input
 * ```ts
 * {
 *   id: string // Field `id` of table `access`.
 *   days: number // Number of days of validity, from now (between 1 and 365).
 * }
 * ```
 * @return int The new expiration (UNIX timestamp in seconds). Or an error code:
 * * -70401: Invalid input.
 * * -70402: There is no access with this ID.
 * * -70403: You are not the owner of this access.
 * * -70404: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $id = $input["id"] ?? null;
    $days = $input["days"] ?? null;
    if (!isAccessId($id) || !isAccessDays($days)) {
        error_log("[access/extend] Invalid input.");
        return -70401;
    }

    $row = getAccess($id);
    if ($row === false) {
        error_log("[access/extend] Access \"{$id}\" does not exist.");
        return -70402;
    }

    $user = $_SESSION["USER"];
    if ((int) $row["user"] !== $user["id"]) {
        error_log("[access/extend] User \"{$user["login"]}\" is not the owner of access \"{$id}\".");
        return -70403;
    }

    $expiration = time() + $days * ACCESS_SECONDS_PER_DAY;
    try {
        $stmt = $DB->query(
            "UPDATE `{$DB->table("access")}` SET `expiration` = ? WHERE `id` = ?",
            $expiration,
            $id
        );
    } catch (Exception $exception) {
        error_log("[access/extend] Database error: " . $exception->getMessage());
        return -70404;
    }

    if ($stmt === false) {
        error_log("[access/extend] Failed to update access \"{$id}\".");
        return -70404;
    }

    return $expiration;
}
