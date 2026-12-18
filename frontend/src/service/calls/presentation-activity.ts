/**
 * Activity codes of the broadcast presentations. Kept apart from `presentation.ts`,
 * that imports the UI library, so that they can be tested without a DOM.
 */

/** Prefix of the activity code of a broadcast presentation: `presentation/{id}/{page}`. */
const PRESENTATION_ACTIVITY_PREFIX = "presentation/";

/**
 * @returns The current activity code that broadcasts a presentation to the students
 * of a class room (see `activity/current-set`), e.g. `presentation/12/3`.
 * @param page Number of the slide, starting at 1 (like the pages of the paged activities).
 */
export function makePresentationActivityCode(presentationId: number, page: number): string {
  return `${PRESENTATION_ACTIVITY_PREFIX}${presentationId}/${page}`;
}

/**
 * Opposite of `makePresentationActivityCode()`.
 * @returns The broadcast presentation and its page (starting at 1), or `null` if
 * `activityCode` is not the code of a broadcast presentation.
 */
export function parsePresentationActivityCode(
  activityCode: string | null | undefined,
): { presentationId: number; page: number } | null {
  const match = /^presentation\/(\d+)\/(\d+)$/.exec(activityCode ?? "");
  return match ? { presentationId: Number(match[1]), page: Number(match[2]) } : null;
}
