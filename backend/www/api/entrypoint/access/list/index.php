<?php
require_once __DIR__ . "/../../../db.php";

$ROLE = "teacher";

/**
 * List all the temporary accesses of the current user, the most recent expiration first.
 * The expired accesses are listed too.
 *
 * @param null $input Ignored.
 * @return mixed
 * ```ts
 * Array<{
 *   id: string
 *   title: string
 *   activity: string // Code of the activity, e.g. "security/cypher/vigenere".
 *   expiration: number // UNIX timestamp in seconds.
 * }>
 * ```
 */
function entrypoint($input)
{
    global $DB;

    $user = $_SESSION["USER"];
    $stmt = $DB->query(
        "SELECT `id`, `title`, `activity`, `expiration` FROM `{$DB->table("access")}`
         WHERE `user` = ? ORDER BY `expiration` DESC",
        $user["id"]
    );
    $rows = $stmt === false ? [] : $stmt->fetchAll();

    return array_map(fn($row) => [
        "id" => $row["id"],
        "title" => $row["title"],
        "activity" => $row["activity"],
        "expiration" => (int) $row["expiration"],
    ], $rows);
}
