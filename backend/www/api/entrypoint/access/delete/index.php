<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../access.php";

$ROLE = "teacher";

/**
 * Delete a temporary access owned by the current user: its link does not work anymore.
 *
 * @param mixed $input
 * ```ts
 * {
 *   id: string // Field `id` of table `access`.
 * }
 * ```
 * @return int
 * * 0: Deletion successful.
 * * -70301: Invalid input.
 * * -70302: There is no access with this ID.
 * * -70303: You are not the owner of this access.
 * * -70304: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $id = $input["id"] ?? null;
    if (!isAccessId($id)) {
        error_log("[access/delete] Invalid input: missing `id`.");
        return -70301;
    }

    $row = getAccess($id);
    if ($row === false) {
        error_log("[access/delete] Access \"{$id}\" does not exist.");
        return -70302;
    }

    $user = $_SESSION["USER"];
    if ((int) $row["user"] !== $user["id"]) {
        error_log("[access/delete] User \"{$user["login"]}\" is not the owner of access \"{$id}\".");
        return -70303;
    }

    try {
        $stmt = $DB->query("DELETE FROM `{$DB->table("access")}` WHERE `id` = ?", $id);
    } catch (Exception $exception) {
        error_log("[access/delete] Database error: " . $exception->getMessage());
        return -70304;
    }

    if ($stmt === false) {
        error_log("[access/delete] Failed to delete access \"{$id}\".");
        return -70304;
    }

    return 0;
}
