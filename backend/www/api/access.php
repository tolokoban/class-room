<?php

require_once __DIR__ . "/db.php";

/** Number of seconds in a day. */
const ACCESS_SECONDS_PER_DAY = 86400;

/** Maximum number of days of validity of a temporary access. */
const ACCESS_MAX_DAYS = 365;

/**
 * Is `$id` a valid ID of temporary access (32 hexadecimal chars)?
 */
function isAccessId($id): bool
{
    return is_string($id) && preg_match('/^[0-9a-f]{32}$/', $id) === 1;
}

/**
 * Is `$code` the code of an activity that can be shared with a temporary access?
 * For instance `security/cypher/vigenere`. The written productions are excluded:
 * they depend on data of a class room.
 */
function isShareableActivityCode($code): bool
{
    return is_string($code)
        && strlen($code) <= 255
        && preg_match('/^[\w-]+(\/[\w-]+)*$/', $code) === 1
        && preg_match('/^written(\/|$)/', $code) !== 1;
}

/**
 * Is `$days` a valid number of days of validity?
 */
function isAccessDays($days): bool
{
    return is_int($days) && $days >= 1 && $days <= ACCESS_MAX_DAYS;
}

/**
 * @return array|false The row of table `access` with this ID, or `false` if it does not exist.
 */
function getAccess(string $id): array|false
{
    global $DB;

    $stmt = $DB->query(
        "SELECT `id`, `user`, `title`, `activity`, `password`, `expiration`
         FROM `{$DB->table("access")}` WHERE `id` = ?",
        $id
    );
    return $stmt === false ? false : $stmt->fetch();
}
