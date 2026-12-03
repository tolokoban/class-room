/** What both sides (the student's OS and the teacher page) know about a pause. */
export interface PauseCodeInput {
  classroomCode: string;
  activityCode: string;
  nickname: string;
  step: string;
  /** Timestamp of the start of the pause (`DayResult.pause.since`). */
  since: number;
}

/**
 * Number of codes accepted for a pause. Each click on "Pause code" in the teacher page shows the
 * next one (index 0, 1, 2…, back to 0 after the last), so that the codes look random.
 */
export const PAUSE_CODES_ACCEPTED = 20;

/**
 * Compute a 4-digit code of a pause. The codes are never stored nor sent: the teacher page
 * computes the code number `index` of the pause, and the student's OS accepts any of the
 * `PAUSE_CODES_ACCEPTED` codes of the pause (see `isValidPauseCode()`).
 * Caveat: anybody reading the bundled code can compute them too. That's accepted:
 * the goal is only to make the student stand up and walk to the teacher.
 * @returns A string of exactly 4 digits.
 */
export function pauseCode(
  { classroomCode, activityCode, nickname, step, since }: PauseCodeInput,
  index = 0,
): string {
  const text = [
    classroomCode,
    activityCode,
    nickname.trim().toLowerCase(),
    step,
    since,
    index,
  ].join("|");
  // FNV-1a, 32 bits.
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return `${hash % 10000}`.padStart(4, "0");
}

/** @returns `true` if `code` is one of the codes accepted for this pause. */
export function isValidPauseCode(input: PauseCodeInput, code: string): boolean {
  const typed = code.trim();
  for (let index = 0; index < PAUSE_CODES_ACCEPTED; index++) {
    if (pauseCode(input, index) === typed) return true;
  }
  return false;
}
