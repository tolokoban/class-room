<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";

$ROLE = "teacher";

/**
 * The slides of a presentation of the current user, to edit them.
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
 *   name: string
 *   revision: number // To give to `presentation/slides-set`.
 *   // Exactly one of `markdown` and `activity` is not `null`.
 *   slides: Array<{
 *     markdown: string | null, activity: string | null, enabled: boolean, tags: string[]
 *   }>
 *   // Styles of the whole presentation (see `SlideStyle` in the frontend), `{}` by default.
 *   style: object
 * }
 * ```
 * Otherwise:
 * * -80801: Invalid input.
 * * -80802: There is no presentation with this ID.
 * * -80803: You are not the owner of this presentation.
 */
function entrypoint($input)
{
    $presentationId = $input["presentationId"] ?? null;
    if (!is_int($presentationId)) {
        error_log("[presentation/slides] Invalid input.");
        return -80801;
    }
    $presentation = resolvePresentation($presentationId, 80800, "presentation/slides");
    if (is_int($presentation)) {
        return $presentation;
    }
    return [
        "name" => $presentation["name"],
        "revision" => $presentation["revision"],
        "slides" => listPresentationSlides($presentationId),
        "style" => decodePresentationStyle($presentation["style"]),
    ];
}
