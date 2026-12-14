import {
  CONTROL_CHANNEL_LABEL,
  ICE_SERVERS,
  MAX_PEERS_PER_ROOM,
  NEGOTIATION_TIMEOUT_MS,
  SIGNALING_URL,
  VIDEO_MAX_BITRATE,
  VIDEO_MAX_FRAMERATE,
} from "./constants";
import { isSignalAnswer, SIGNAL_ANSWER, SIGNAL_OFFER } from "./signaling/messages";
import { SignalingClient, type SignalMessage } from "./signaling/signaling-client";
import { getLocalSdp, makeRoomId } from "./utils";

/** One WebRTC connection between the teacher and a student. */
interface Viewer {
  connection: RTCPeerConnection;
  sender: RTCRtpSender;
  /** Pending until the student answers our offer and the connection opens. */
  timer: ReturnType<typeof setTimeout> | undefined;
  connected: boolean;
}

/**
 * Teacher side of the screen sharing: the "server" of the signaling protocol.
 *
 * It joins a fresh room of the signaling server and stays in it as long as the sharing lasts.
 * Every new peer of the room is a student who wants to watch: it gets an offer with the video track.
 * Each student has their own `RTCPeerConnection` (the teacher encodes one stream per student).
 *
 * Caution: the browser stops the stream when the user clicks its "Stop sharing" button;
 * listen to `onTrackEnded` to know it.
 */
export class ScreenBroadcaster {
  /** Called whenever the number of connected students changes. */
  public onViewersCount: (count: number) => void = () => {};
  /** Called when the signaling room is lost for good (the sharing cannot accept new students). */
  public onError: (error: Error) => void = () => {};
  /** Called when the shared video track ends (the user stopped the sharing in the browser UI). */
  public onTrackEnded: () => void = () => {};

  /** Room id of the signaling server, to give to the students. */
  public readonly roomId = makeRoomId();

  private signaling: SignalingClient | null = null;
  private readonly viewers = new Map<string, Viewer>();
  /** Peers already handled: a peer id is never offered twice. */
  private readonly knownPeers = new Set<string>();
  private track: MediaStreamTrack;
  private stopped = false;

  constructor(private stream: MediaStream) {
    this.track = this.attachStream(stream);
  }

  /** Number of students currently receiving the stream. */
  get viewersCount(): number {
    let count = 0;
    for (const viewer of this.viewers.values()) if (viewer.connected) count++;
    return count;
  }

  /**
   * Join the signaling room and start accepting students.
   * @throws If the signaling server cannot be reached.
   */
  async start(): Promise<void> {
    const signaling = await SignalingClient.join(SIGNALING_URL, this.roomId, MAX_PEERS_PER_ROOM);
    if (this.stopped) {
      signaling.leave();
      return;
    }
    this.signaling = signaling;
    signaling.onPeers = this.handlePeers;
    signaling.onMessage = this.handleMessage;
    signaling.onError = (error) => this.onError(error);
    signaling.start();
  }

  /**
   * Share another stream (another screen or window) without disconnecting the students.
   * The previous stream is stopped.
   */
  async replaceStream(stream: MediaStream): Promise<void> {
    const previous = this.stream;
    this.stream = stream;
    this.track = this.attachStream(stream);
    await Promise.all(
      Array.from(this.viewers.values(), (viewer) =>
        viewer.sender.replaceTrack(this.track).catch(() => {
          // This connection is closing anyway.
        }),
      ),
    );
    stopStream(previous);
  }

  /** Stop the sharing: every student is disconnected, and the stream is stopped. */
  stop() {
    if (this.stopped) return;

    this.stopped = true;
    this.signaling?.leave();
    for (const peerId of Array.from(this.viewers.keys())) this.closeViewer(peerId);
    stopStream(this.stream);
  }

  private attachStream(stream: MediaStream): MediaStreamTrack {
    const [track] = stream.getVideoTracks();
    if (!track) throw new Error("The stream has no video track!");

    // Tells the encoder to keep the text sharp instead of the motion fluid.
    track.contentHint = "detail";
    track.addEventListener("ended", () => {
      if (track === this.track && !this.stopped) this.onTrackEnded();
    });
    return track;
  }

  private readonly handlePeers = (peers: string[]) => {
    for (const peerId of peers) {
      if (this.knownPeers.has(peerId)) continue;

      this.knownPeers.add(peerId);
      this.offer(peerId).catch(() => this.closeViewer(peerId));
    }
  };

  private readonly handleMessage = (message: SignalMessage) => {
    if (message.type !== SIGNAL_ANSWER || !isSignalAnswer(message.payload)) return;

    const viewer = this.viewers.get(message.from);
    if (!viewer || viewer.connection.signalingState !== "have-local-offer") return;

    viewer.connection
      .setRemoteDescription({ type: "answer", sdp: message.payload.sdp })
      .catch(() => this.closeViewer(message.from));
  };

  /** Create the connection of a new student and send them our offer. */
  private async offer(peerId: string) {
    const connection = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    const { sender } = connection.addTransceiver(this.track, {
      direction: "sendonly",
      streams: [this.stream],
      sendEncodings: [{ maxBitrate: VIDEO_MAX_BITRATE, maxFramerate: VIDEO_MAX_FRAMERATE }],
    });
    // Its only purpose is to tell the student, right away, that the sharing is over
    // (it closes as soon as one side closes the connection).
    const channel = connection.createDataChannel(CONTROL_CHANNEL_LABEL);
    const viewer: Viewer = {
      connection,
      sender,
      connected: false,
      timer: setTimeout(() => this.closeViewer(peerId), NEGOTIATION_TIMEOUT_MS),
    };
    this.viewers.set(peerId, viewer);
    channel.addEventListener("open", () => {
      clearTimeout(viewer.timer);
      viewer.connected = true;
      this.onViewersCount(this.viewersCount);
    });
    channel.addEventListener("close", () => this.closeViewer(peerId));
    connection.addEventListener("connectionstatechange", () => {
      if (connection.connectionState === "failed") this.closeViewer(peerId);
    });

    await connection.setLocalDescription(await connection.createOffer());
    const sdp = await getLocalSdp(connection);
    if (this.stopped || !this.viewers.has(peerId)) return;

    await this.signaling?.send(peerId, SIGNAL_OFFER, { sdp });
  }

  private closeViewer(peerId: string) {
    const viewer = this.viewers.get(peerId);
    if (!viewer) return;

    this.viewers.delete(peerId);
    clearTimeout(viewer.timer);
    viewer.connection.close();
    if (viewer.connected) this.onViewersCount(this.viewersCount);
  }
}

/** Stop all the tracks of a stream (the browser then hides its "sharing" indicator). */
function stopStream(stream: MediaStream) {
  for (const track of stream.getTracks()) track.stop();
}
