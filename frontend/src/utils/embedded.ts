/**
 * @returns `true` if the app is displayed in a frame of another page of the app:
 * an activity slide of a broadcast presentation (see `ActivityFrame` in `BroadcastStage`).
 * In this case, the page is displayed without header, and the student's page
 * does not follow the current activity of the class room.
 */
export function isEmbedded(): boolean {
  try {
    return globalThis.self !== globalThis.top;
  } catch {
    // The parent page has another origin: we can't read it.
    return true;
  }
}
