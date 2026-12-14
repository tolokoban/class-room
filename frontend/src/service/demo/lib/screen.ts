/**
 * Translation of the screen sharing constants of `backend/www/api/class.php`.
 */

/** Room ids of the signaling server used for the screen sharing. */
export const SCREEN_ROOM_PATTERN = /^[A-Za-z0-9_-]{16,64}$/;

/** Seconds without heartbeat after which a screen sharing is considered over. */
export const SCREEN_TIMEOUT = 60;
