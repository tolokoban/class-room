<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * Create a folder of presentations, owned by the current user.
 *
 * @param mixed $input
 * ```ts
 * {
 *   parent: number | null // Field `id` of table `presentation_folder`, or `null` for a root folder.
 *   name: string
 * }
 * ```
 * @return mixed In case of success: `{ folderId: number }`. Otherwise:
 * * -80501: Invalid input.
 * * -80502: There is no folder with the ID `parent`.
 * * -80503: You are not the owner of the folder `parent`.
 * * -80504: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $parent = $input["parent"] ?? null;
    $name = sanitizePresentationName($input["name"] ?? null);
    if (!is_array($input) || !array_key_exists("parent", $input) || ($parent !== null && !is_int($parent)) || $name === false) {
        error_log("[presentation/folder-add] Invalid input.");
        return -80501;
    }
    if ($parent !== null) {
        $resolved = resolvePresentationFolder($parent, 80500, "presentation/folder-add");
        if (is_int($resolved)) {
            return $resolved;
        }
    }

    try {
        $DB->query(
            "INSERT INTO `{$DB->table("presentation_folder")}` (`user`, `parent`, `name`) VALUES (?, ?, ?)",
            $_SESSION["USER"]["id"],
            $parent,
            $name
        );
        return ["folderId" => (int) $DB->lastId()];
    } catch (Exception $exception) {
        error_log("[presentation/folder-add] Database error: " . $exception->getMessage());
        return -80504;
    }
}
