<?php

require_once __DIR__ . "/db.php";

/**
 * Check if a class `code` is already used by another class room.
 *
 * @param int|null $exceptId ID of a class to ignore (the one being updated).
 */
function isClassCodeUsed(string $code, ?int $exceptId = null): bool
{
    global $DB;

    $stmt = $DB->query(
        "SELECT `id` FROM `{$DB->table("class")}` WHERE `code` = ? AND `id` <> ?",
        $code,
        $exceptId ?? 0
    );
    return $stmt !== false && $stmt->fetch() !== false;
}

/**
 * Is this `PDOException` caused by a duplicate entry on a UNIQUE key?
 */
function isDuplicateKeyError(Exception $exception): bool
{
    return $exception instanceof PDOException
        && ($exception->errorInfo[1] ?? null) === 1062;
}

/**
 * Room ids of the signaling server used for the screen sharing (see `class/screen-set`).
 * The signaling server accepts up to 64 characters: at least 16 makes the room hard to guess.
 */
const SCREEN_ROOM_PATTERN = '/^[A-Za-z0-9_-]{16,64}$/';

/**
 * A screen sharing whose teacher has not sent a heartbeat for this many seconds
 * is considered over (the tab of the teacher has been closed without stopping it).
 */
const SCREEN_TIMEOUT = 60;
