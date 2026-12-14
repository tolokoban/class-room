import {
  CONTROL_CHANNEL_LABEL,
  ICE_SERVERS,
  JOIN_JITTER_MS,
  MAX_PEERS_PER_ROOM,
  NEGOTIATION_TIMEOUT_MS,
  OFFER_TIMEOUT_MS,
  SIGNALING_URL,
} from "./constants";
import { isSignalOffer, SIGNAL_ANSWER, SIGNAL_OFFER } from "./signaling/messages";
import { SignalingClient } from "./signaling/signaling-client";
import { getLocalSdp, sleep } from "./utils";

/**
 * - `connecting`: joining the signaling room.
 * - `waiting`: waiting for the offer of the teacher.
 * - `connected`: the video is received.
 * - `ended`: the teacher stopped the sharing (or the connection was lost).
 * - `not-found`: nobody shares a screen in this room (anymore).
 * - `failed`: the connection could not be established (network, firewall...).
 */
export type ScreenViewerStatus =
  | "connecting"
  | "waiting"
  | "connected"
  | "ended"
  | "not-found"
  | "failed";

export interface ScreenViewerHandlers {
  onStatus(status: ScreenViewerStatus): void;
  onStream(stream: MediaStream): void;
}

/**
 * Student side of the screen sharing: the "client" of the signaling protocol.
 *
 * 1. Wait a random delay (to spread the requests of a whole class room).
 * 2. Join the signaling room and wait for the offer of the teacher.
 * 3. Answer it, and leave the signaling room as soon as the connection is open:
 *    the signaling server limits the requests per IP address, and a school has only one.
 *
 * @returns A function that closes the connection.
 */
export function watchScreen(roomId: string, handlers: ScreenViewerHandlers): () => void {
  const session = new ViewerSession(roomId, handlers);
  void session.run();
  return () => session.close();
}

class ViewerSession {
  private signaling: SignalingClient | null = null;
  private connection: RTCPeerConnection | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private closed = false;
  private status: ScreenViewerStatus | null = null;

  constructor(
    private readonly roomId: string,
    private readonly handlers: ScreenViewerHandlers,
  ) {}

  async run() {
    this.setStatus("connecting");
    await sleep(Math.random() * JOIN_JITTER_MS);
    if (this.closed) return;

    try {
      this.signaling = await SignalingClient.join(SIGNALING_URL, this.roomId, MAX_PEERS_PER_ROOM);
    } catch {
      this.finish("failed");
      return;
    }
    if (this.closed) {
      this.signaling.leave();
      return;
    }

    const { signaling } = this;
    signaling.onError = () => this.finish("failed");
    signaling.onMessage = (message) => {
      if (message.type !== SIGNAL_OFFER || this.connection || !isSignalOffer(message.payload)) {
        return;
      }
      this.answer(message.from, message.payload.sdp).catch(() => this.finish("failed"));
    };
    this.setStatus("waiting");
    this.startTimer(OFFER_TIMEOUT_MS, "not-found");
    signaling.start();
  }

  close() {
    if (this.closed) return;

    this.closed = true;
    clearTimeout(this.timer);
    this.signaling?.leave();
    this.connection?.close();
  }

  private async answer(teacherPeerId: string, offer: string) {
    const connection = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    this.connection = connection;
    this.startTimer(NEGOTIATION_TIMEOUT_MS, "failed");
    connection.addEventListener("track", ({ streams, track }) => {
      this.handlers.onStream(streams[0] ?? new MediaStream([track]));
    });
    connection.addEventListener("datachannel", ({ channel }) => {
      if (channel.label !== CONTROL_CHANNEL_LABEL) return;

      channel.addEventListener("open", () => {
        clearTimeout(this.timer);
        // The signaling room is not needed anymore.
        this.signaling?.leave();
        this.setStatus("connected");
      });
      channel.addEventListener("close", () => this.finish("ended"));
    });
    connection.addEventListener("connectionstatechange", () => {
      if (connection.connectionState === "failed") {
        this.finish(this.status === "connected" ? "ended" : "failed");
      }
    });

    await connection.setRemoteDescription({ type: "offer", sdp: offer });
    await connection.setLocalDescription(await connection.createAnswer());
    const sdp = await getLocalSdp(connection);
    if (this.closed) return;

    await this.signaling?.send(teacherPeerId, SIGNAL_ANSWER, {
      sdp,
      clientId: this.signaling.id,
    });
  }

  private startTimer(delayMs: number, status: ScreenViewerStatus) {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.finish(status), delayMs);
  }

  /** Final state: everything is closed. */
  private finish(status: ScreenViewerStatus) {
    if (this.closed) return;

    this.close();
    this.setStatus(status);
  }

  private setStatus(status: ScreenViewerStatus) {
    this.status = status;
    this.handlers.onStatus(status);
  }
}
