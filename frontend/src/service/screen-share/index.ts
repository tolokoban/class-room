/**
 * Screen sharing from the teacher to the students, with WebRTC.
 * The signaling goes through https://signal.tolokoban.org (same protocol as `tgd2/lib/src/rtc/com`).
 */

export { ScreenBroadcaster } from "./broadcaster";
export { HEARTBEAT_INTERVAL_MS } from "./constants";
export { listenToScreenStop, requestScreenStop } from "./stop-request";
export { watchScreen, type ScreenViewerHandlers, type ScreenViewerStatus } from "./viewer";

/** @returns The window name of the control tab of the screen sharing of a class room. */
export function getScreenControlWindowName(classroom: string): string {
  return `classroom-screen-control-${classroom}`;
}

/** @returns The window name of the tab where a student watches a screen sharing. */
export function getScreenViewerWindowName(roomId: string): string {
  return `classroom-screen-${roomId}`;
}

/**
 * Open `path` (a route like `/screen/xyz`) in another tab of the browser.
 * If a tab with the same `windowName` is already open, it is reused and focused.
 * Caution: browsers only allow it in the handler of a user action (a click...).
 */
export function openInTab(path: string, windowName: string) {
  const url = `${globalThis.location.origin}${globalThis.location.pathname}#${path}`;
  globalThis.open(url, windowName);
}
