<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../access.php";

$ROLE = "teacher";

/**
 * Change the password of a temporary access owned by the current user.
 * The visitors who have already opened the access are not disconnected.
 *
 * @param mixed $input
 * ```ts
 * {
 *   id: string // Field `id` of table `access`.
 *   password: string // The new password (not empty).
 * }
 * ```
 * @return int
 * * 0: Password changed.
 * * -70701: Invalid input.
 * * -70702: There is no access with this ID.
 * * -70703: You are not the owner of this access.
 * * -70704: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $id = $input["id"] ?? null;
    $password = $input["password"] ?? null;
    if (!isAccessId($id) || !is_string($password) || $password === "") {
        error_log("[access/password] Invalid input.");
        return -70701;
    }

    $row = getAccess($id);
    if ($row === false) {
        error_log("[access/password] Access \"{$id}\" does not exist.");
        return -70702;
    }

    $user = $_SESSION["USER"];
    if ((int) $row["user"] !== $user["id"]) {
        error_log("[access/password] User \"{$user["login"]}\" is not the owner of access \"{$id}\".");
        return -70703;
    }

    try {
        $stmt = $DB->query(
            "UPDATE `{$DB->table("access")}` SET `password` = ? WHERE `id` = ?",
            password_hash($password, PASSWORD_DEFAULT),
            $id
        );
    } catch (Exception $exception) {
        error_log("[access/password] Database error: " . $exception->getMessage());
        return -70704;
    }

    if ($stmt === false) {
        error_log("[access/password] Failed to update access \"{$id}\".");
        return -70704;
    }

    return 0;
}
