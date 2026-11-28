<?php
require_once __DIR__ . "/../../../db.php";
require_once __DIR__ . "/../../../file.php";

$ROLE = "";

/**
 * Send the content of a file of the library.
 * It is meant to be the target of a link, so the input can be passed in the query string:
 * `api/file/get?fileId=47211&classroomCode=ABC&computer=XYZ`.
 *
 * The owner of the file can always get it (`classroomCode` and `computer` are not needed).
 * A student can only get it if it is visible in the class room `classroomCode`
 * (one of its folders is assigned to it, and none of them is private),
 * and if `computer` has a seat in this class room.
 *
 * @param mixed $input
 * ```ts
 * {
 *   fileId: number // Field `id` of table `folder_file`.
 *   classroomCode?: string // Field `code` of table `class`.
 *   computer?: string // Unique identifier of the student's computer.
 * }
 * ```
 * @return mixed In case of success, the content of the file is sent
 * and the script stops. Otherwise (with the matching HTTP status):
 * * -50501: Invalid input.
 * * -50502: There is no file with this ID.
 * * -50503: You are not allowed to get this file.
 * * -50504: The content of the file is missing on the server (reported in the logs).
 */
function entrypoint($input)
{
    $fileId = $input["fileId"] ?? $_GET["fileId"] ?? null;
    if (is_string($fileId) && ctype_digit($fileId)) {
        $fileId = (int) $fileId;
    }
    $classroomCode = $input["classroomCode"] ?? $_GET["classroomCode"] ?? null;
    $computer = $input["computer"] ?? $_GET["computer"] ?? null;
    if (
        !is_int($fileId)
        || ($classroomCode !== null && !is_string($classroomCode))
        || ($computer !== null && !is_string($computer))
    ) {
        error_log("[file/get] Invalid input.");
        http_response_code(400);
        return -50501;
    }

    $file = findLibraryFile($fileId);
    if ($file === false) {
        error_log("[file/get] File #{$fileId} does not exist.");
        http_response_code(404);
        return -50502;
    }

    if (!canGetLibraryFile($file, $classroomCode, $computer)) {
        error_log("[file/get] File #{$fileId} is not visible for this user.");
        http_response_code(403);
        return -50503;
    }

    $path = getFilePath($fileId, $file["name"]);
    if (!is_file($path)) {
        error_log("[file/get] Missing content for file #{$fileId}: \"$path\".");
        http_response_code(404);
        return -50504;
    }

    // The content can be replaced while keeping the same ID.
    sendFileContent($path, $file["name"], $file["mime"]);
}

/**
 * The owner can always get the file. A student only if the file is visible
 * (and not private) in a class room where they have a seat.
 */
function canGetLibraryFile(array $file, ?string $classroomCode, ?string $computer): bool
{
    $user = $_SESSION["USER"] ?? null;
    if ($user !== null && $file["user"] === $user["id"]) {
        return true;
    }
    if (!isNonEmptyString($classroomCode)) {
        return false;
    }
    $reader = resolveClassroomReader($classroomCode, $computer, -50500, "file/get");
    if (is_int($reader) || $reader["class"]["user"] !== $file["user"]) {
        return false;
    }
    $folders = getClassroomFolders(
        listFolders($file["user"]),
        getAssignedFolders($reader["class"]["id"]),
        false
    );
    return isset($folders[$file["folder"]]);
}
