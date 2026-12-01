<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../access.php";

$ROLE = "";

/** Delay added to a wrong password, to slow down the brute force attacks. */
const ACCESS_OPEN_WRONG_PASSWORD_DELAY_SEC = 1;

/**
 * Open a temporary access with its password.
 *
 * @param mixed $input
 * ```ts
 * {
 *   id: string // Field `id` of table `access`.
 *   password: string
 * }
 * ```
 * @return mixed In case of success:
 * ```ts
 * {
 *   activity: string // Code of the activity, e.g. "security/cypher/vigenere".
 *   expiration: number // UNIX timestamp in seconds.
 * }
 * ```
 * Otherwise:
 * * -70601: Invalid input.
 * * -70602: There is no access with this ID.
 * * -70603: This access has expired.
 * * -70604: Wrong password.
 */
function entrypoint($input)
{
    $id = $input["id"] ?? null;
    $password = $input["password"] ?? null;
    if (!isAccessId($id) || !is_string($password)) {
        error_log("[access/open] Invalid input.");
        return -70601;
    }

    $row = getAccess($id);
    if ($row === false) {
        return -70602;
    }

    $expiration = (int) $row["expiration"];
    if ($expiration <= time()) {
        return -70603;
    }

    if (!password_verify($password, $row["password"])) {
        sleep(ACCESS_OPEN_WRONG_PASSWORD_DELAY_SEC);
        return -70604;
    }

    return [
        "activity" => $row["activity"],
        "expiration" => $expiration,
    ];
}
