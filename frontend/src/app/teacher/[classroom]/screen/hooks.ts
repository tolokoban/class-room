import React from "react";

import { Notif } from "@/components/Notification";
import { API } from "@/service/calls";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import {
  HEARTBEAT_INTERVAL_MS,
  listenToScreenStop,
  ScreenBroadcaster,
} from "@/service/screen-share";

import { useTranslation } from "./translation";

export type ScreenControlStatus = "idle" | "starting" | "sharing";

/**
 * Everything the control tab of a screen sharing needs:
 * start, change the shared screen, stop, and the number of connected students.
 *
 * The sharing lives as long as this tab: closing it (or leaving this page) stops it.
 */
export function useScreenControl(classroom: string) {
  const tr = useTranslation();
  const translateError = useApiErrorTranslator();
  const [status, setStatus] = React.useState<ScreenControlStatus>("idle");
  const [stream, setStream] = React.useState<MediaStream | null>(null);
  const [viewers, setViewers] = React.useState(0);
  const session = React.useRef<Session | null>(null);

  const stop = React.useCallback(() => {
    const current = session.current;
    session.current = null;
    if (!current) return;

    current.stop();
    setStatus("idle");
    setStream(null);
    setViewers(0);
    API.class
      .screenSet({ classroomCode: classroom, screen: null })
      .catch((error: unknown) => Notif.error(translateError(error)));
  }, [classroom, translateError]);

  useStopOnLeave(session, classroom);
  // The overview of the class room (another tab) also has a "stop" button.
  React.useEffect(() => listenToScreenStop(classroom, stop), [classroom, stop]);

  const start = async () => {
    if (session.current) return;

    const media = await pickScreen();
    if (!media) return;

    setStatus("starting");
    try {
      const current = await startSession(classroom, media, {
        onViewersCount: setViewers,
        onTrackEnded: stop,
        onError: () => Notif.error(tr.signalingLost),
      });
      session.current = current;
      setStream(media);
      setStatus("sharing");
    } catch (error) {
      stopStream(media);
      setStatus("idle");
      Notif.error(
        error instanceof Error && error.name === "Signaling"
          ? tr.signalingError
          : translateError(error),
      );
    }
  };

  const change = async () => {
    const current = session.current;
    if (!current) return;

    const media = await pickScreen();
    if (!media || session.current !== current) {
      if (media) stopStream(media);
      return;
    }
    await current.broadcaster.replaceStream(media);
    setStream(media);
  };

  return { status, stream, viewers, start, change, stop };
}

/** A running screen sharing. */
interface Session {
  broadcaster: ScreenBroadcaster;
  stop(): void;
}

interface SessionHandlers {
  onViewersCount(count: number): void;
  onTrackEnded(): void;
  onError(): void;
}

/**
 * Join the signaling room, publish it for the students (`class/screen-set`),
 * and keep it alive with a heartbeat.
 * @throws An error named "Signaling" if the signaling server cannot be reached,
 * or an `ApiError` if the backend refused the room.
 */
async function startSession(
  classroom: string,
  media: MediaStream,
  handlers: SessionHandlers,
): Promise<Session> {
  const broadcaster = new ScreenBroadcaster(media);
  broadcaster.onViewersCount = handlers.onViewersCount;
  broadcaster.onTrackEnded = handlers.onTrackEnded;
  broadcaster.onError = handlers.onError;
  try {
    await broadcaster.start();
  } catch {
    broadcaster.stop();
    const error = new Error("Unable to reach the signaling server.");
    error.name = "Signaling";
    throw error;
  }
  const publish = () =>
    API.class.screenSet({ classroomCode: classroom, screen: broadcaster.roomId });
  try {
    await publish();
  } catch (error) {
    broadcaster.stop();
    throw error;
  }
  const heartbeat = globalThis.setInterval(() => {
    // A failed heartbeat is retried at the next tick (the timeout is 3 heartbeats long).
    publish().catch(() => {});
  }, HEARTBEAT_INTERVAL_MS);
  return {
    broadcaster,
    stop() {
      globalThis.clearInterval(heartbeat);
      broadcaster.stop();
    },
  };
}

/**
 * Stop the sharing when the tab is closed or when the user leaves this page.
 * The backend is told with a `keepalive` request, which survives the closing of the tab.
 * If it fails anyway, the sharing expires after 60 seconds without heartbeat.
 */
function useStopOnLeave(session: React.RefObject<Session | null>, classroom: string) {
  React.useEffect(() => {
    const leave = () => {
      const current = session.current;
      session.current = null;
      if (!current) return;

      current.stop();
      API.class
        .screenSet({ classroomCode: classroom, screen: null }, { keepalive: true })
        .catch(() => {});
    };
    globalThis.addEventListener("pagehide", leave);
    return () => {
      globalThis.removeEventListener("pagehide", leave);
      leave();
    };
  }, [session, classroom]);
}

/**
 * Ask the user which screen, window or tab to share (without sound).
 * @returns `null` if the user cancelled.
 */
async function pickScreen(): Promise<MediaStream | null> {
  try {
    return await navigator.mediaDevices.getDisplayMedia({
      video: { frameRate: { max: 15 } },
      audio: false,
    });
  } catch {
    // The user cancelled, or the browser refused.
    return null;
  }
}

function stopStream(stream: MediaStream) {
  for (const track of stream.getTracks()) track.stop();
}
