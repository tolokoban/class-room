/**
 * The screen sharing lives in its control tab. These functions let the other tabs of the same
 * browser ask it to stop.
 */

const CHANNEL_NAME = "classroom-screen-stop";

/**
 * Ask the control tab of `classroom` to stop its screen sharing.
 * Beware: nothing tells if this tab exists, and a tab in another browser is not reached.
 */
export function requestScreenStop(classroom: string) {
  const channel = new BroadcastChannel(CHANNEL_NAME);
  channel.postMessage(classroom);
  channel.close();
}

/**
 * Call `onStop` each time another tab asks to stop the screen sharing of `classroom`.
 * @returns A function to stop listening.
 */
export function listenToScreenStop(classroom: string, onStop: () => void): () => void {
  const channel = new BroadcastChannel(CHANNEL_NAME);
  channel.addEventListener("message", (event: MessageEvent<unknown>) => {
    if (event.data === classroom) onStop();
  });
  return () => channel.close();
}
