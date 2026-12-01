<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../access.php";

$ROLE = "";

/**
 * Check that a temporary access exists and has not expired, without its password.
 * It is called before asking for the password, and regularly during the visit
 * (the teacher can delete the access, or it can expire).
 *
 * @param mixed $input
 * ```ts
 * {
 *   id: string // Field `id` of table `access`.
 * }
 * ```
 * @return int The expiration (UNIX timestamp in seconds). Or an error code:
 * * -70501: Invalid input.
 * * -70502: There is no access with this ID.
 * * -70503: This access has expired.
 */
function entrypoint($input)
{
    $id = $input["id"] ?? null;
    if (!isAccessId($id)) {
        error_log("[access/check] Invalid input.");
        return -70501;
    }

    $row = getAccess($id);
    if ($row === false) {
        return -70502;
    }

    $expiration = (int) $row["expiration"];
    if ($expiration <= time()) {
        return -70503;
    }

    return $expiration;
}
