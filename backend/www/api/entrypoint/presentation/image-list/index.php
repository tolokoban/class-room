<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * The images stored for the slides of a presentation of the current user, in the order
 * they have been added. In the markdown, `image:{id}` is the URL of an image.
 *
 * @param mixed $input
 * ```ts
 * {
 *   presentationId: number // Field `id` of table `presentation`.
 * }
 * ```
 * @return mixed In case of success:
 * ```ts
 * {
 *   images: Array<{
 *     id: number
 *     mime: string
 *     size: number // In bytes.
 *   }>
 * }
 * ```
 * Otherwise:
 * * -81201: Invalid input.
 * * -81202: There is no presentation with this ID.
 * * -81203: You are not the owner of this presentation.
 */
function entrypoint($input)
{
    global $DB;

    $presentationId = $input["presentationId"] ?? null;
    if (!is_int($presentationId)) {
        error_log("[presentation/image-list] Invalid input.");
        return -81201;
    }
    $presentation = resolvePresentation($presentationId, 81200, "presentation/image-list");
    if (is_int($presentation)) {
        return $presentation;
    }
    $stmt = $DB->query(
        "SELECT `id`, `mime`, `size` FROM `{$DB->table("presentation_image")}`
         WHERE `presentation` = ? ORDER BY `id`",
        $presentationId
    );
    return [
        "images" => array_map(
            fn($row) => ["id" => (int) $row["id"], "mime" => $row["mime"], "size" => (int) $row["size"]],
            $stmt === false ? [] : $stmt->fetchAll()
        ),
    ];
}
