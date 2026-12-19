<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../presentation.php";
require_once __DIR__ . "/../../../activity.php";

$ROLE = "";

/**
 * The slides of the presentation broadcast to the students of a class room:
 * its current activity is `presentation/{id}/{page}`, set by the teacher
 * with `activity/current-set`. The page is not returned: it is in the activity code.
 *
 * Only a presentation of the owner of the class room can be read this way.
 *
 * @param mixed $input
 * ```ts
 * {
 *   classroomCode: string // Field `code` of table `class`.
 * }
 * ```
 * @return mixed In case of success:
 * ```ts
 * {
 *   presentationId: number
 *   name: string
 *   // Exactly one of `markdown` and `activity` is not `null`.
 *   // Only the enabled slides (`enabled` is always `true`).
 *   slides: Array<{
 *     markdown: string | null, activity: string | null, enabled: boolean, tags: string[]
 *   }>
 *   // Styles of the whole presentation (see `SlideStyle` in the frontend), `{}` by default.
 *   style: object
 * }
 * ```
 * Otherwise:
 * * -81501: Invalid input.
 * * -81502: There is no class room with this code.
 * * -81503: No presentation is broadcast in this class room.
 */
function entrypoint($input)
{
    global $DB;

    $classroomCode = $input["classroomCode"] ?? null;
    if (!isNonEmptyString($classroomCode)) {
        error_log("[presentation/broadcast] Invalid input.");
        return -81501;
    }

    $class = findClassByCode($classroomCode);
    if ($class === false) {
        error_log("[presentation/broadcast] Class room \"$classroomCode\" does not exist.");
        return -81502;
    }

    $presentationId = getBroadcastPresentationId($class["activity"]);
    $stmt = $presentationId === null ? false : $DB->query(
        "SELECT * FROM `{$DB->table("presentation")}` WHERE `id` = ? AND `user` = ?",
        $presentationId,
        $class["user"]
    );
    $presentation = $stmt === false ? false : $stmt->fetch();
    if ($presentation === false) {
        error_log("[presentation/broadcast] No presentation is broadcast in class room \"$classroomCode\".");
        return -81503;
    }

    return [
        "presentationId" => (int) $presentation["id"],
        "name" => $presentation["name"],
        // The disabled slides are not part of the slideshow. The page of the activity code
        // is the position in this list (the teacher's tab does the same).
        "slides" => array_values(array_filter(
            listPresentationSlides((int) $presentation["id"]),
            fn($slide) => $slide["enabled"]
        )),
        "style" => decodePresentationStyle($presentation["style"]),
    ];
}
