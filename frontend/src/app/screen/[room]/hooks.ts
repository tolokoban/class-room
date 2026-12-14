import React from "react";

import { type ScreenViewerStatus, watchScreen } from "@/service/screen-share";
import { enterFullscreen, exitFullscreen, isFullscreen } from "@/utils/fullscreen";

/**
 * Connect to the screen sharing of the signaling room `room`.
 * `retry()` starts a new connection (after an error or the end of the sharing).
 */
export function useScreenViewer(room: string) {
  const [status, setStatus] = React.useState<ScreenViewerStatus>("connecting");
  const [stream, setStream] = React.useState<MediaStream | null>(null);
  const [attempt, setAttempt] = React.useState(0);
  React.useEffect(() => {
    setStream(null);
    // `attempt` is only here to restart the connection.
    void attempt;
    return watchScreen(room, { onStatus: setStatus, onStream: setStream });
  }, [room, attempt]);
  return {
    status,
    stream: status === "connected" ? stream : null,
    retry: () => setAttempt((value) => value + 1),
    toggleFullscreen: () => {
      if (isFullscreen()) void exitFullscreen();
      else void enterFullscreen();
    },
  };
}
