<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * Create an empty presentation, owned by the current user.
 *
 * @param mixed $input
 * ```ts
 * {
 *   folder: number | null // Field `id` of table `presentation_folder`, or `null` for the root.
 *   name: string
 * }
 * ```
 * @return mixed In case of success: `{ presentationId: number }`. Otherwise:
 * * -80201: Invalid input.
 * * -80202: There is no folder with this ID.
 * * -80203: You are not the owner of this folder.
 * * -80204: Database error (reported in the logs).
 */
function entrypoint($input)
{
    global $DB;

    $folder = $input["folder"] ?? null;
    $name = sanitizePresentationName($input["name"] ?? null);
    if (!is_array($input) || !array_key_exists("folder", $input) || ($folder !== null && !is_int($folder)) || $name === false) {
        error_log("[presentation/add] Invalid input.");
        return -80201;
    }
    if ($folder !== null) {
        $resolved = resolvePresentationFolder($folder, 80200, "presentation/add");
        if (is_int($resolved)) {
            return $resolved;
        }
    }

    try {
        $DB->query(
            "INSERT INTO `{$DB->table("presentation")}` (`user`, `folder`, `name`) VALUES (?, ?, ?)",
            $_SESSION["USER"]["id"],
            $folder,
            $name
        );
        return ["presentationId" => (int) $DB->lastId()];
    } catch (Exception $exception) {
        error_log("[presentation/add] Database error: " . $exception->getMessage());
        return -80204;
    }
}
