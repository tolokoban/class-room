import {
  DEFAULT_POLL_INTERVAL_MS,
  MAX_POLL_BACKOFF_MS,
  MIN_POLL_INTERVAL_MS,
  SIGNALING_SEND_RETRIES,
} from "../constants";
import { sleep } from "../utils";
import { isRetryableSignalingError, signalingRequest } from "./http";

/**
 * A message relayed by the signaling server.
 */
export interface SignalMessage {
  id: number;
  /** Peer id of the sender. */
  from: string;
  type: string;
  payload: unknown;
}

interface JoinResponse {
  id: string;
  token: string;
  peers: string[];
  maxPeers: number;
  pollInterval: number;
}

interface PollResponse {
  messages: SignalMessage[];
  peers: string[];
}

/**
 * Client of the signaling server https://signal.tolokoban.org
 * Adapted from `tgd2/lib/src/rtc/com/signaling/signaling-client.ts`.
 *
 * - `join` gives this peer a public `id` (used by the others to address it) and a secret token.
 * - Polling delivers the messages sent to this peer, and the list of the other peers of the room.
 * - Temporary errors (network, 429 rate limiting, 5xx) slow the polling down instead of stopping it.
 *
 * Caution: the server limits the number of requests per IP address (200 every 10 seconds),
 * and all the computers of a school usually share the same public IP address.
 * So, students must only stay in a room while they are connecting.
 */
export class SignalingClient {
  /** Called for each received message, in order. */
  public onMessage: (message: SignalMessage) => void = () => {};
  /** Called after each successful poll with the list of the other peers, in joining order. */
  public onPeers: (peers: string[]) => void = () => {};
  /** Called when polling fails for good (our peer expired, the room is gone...). */
  public onError: (error: Error) => void = () => {};

  private since = 0;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private started = false;
  private stopped = false;
  private delay: number;

  private constructor(
    private readonly baseUrl: string,
    public readonly room: string,
    /** Our own peer id in the room. */
    public readonly id: string,
    private readonly token: string,
    /** The other peers of the room, in joining order. */
    public peers: string[],
    private readonly pollInterval: number,
  ) {
    this.delay = pollInterval;
  }

  /**
   * Join a room. The room is created if it does not exist yet.
   * @param maxPeers Maximum number of peers in the room. Only used if the room is created.
   * @throws `SignalingHttpError` or `SignalingNetworkError`.
   */
  static async join(baseUrl: string, room: string, maxPeers: number): Promise<SignalingClient> {
    const data = await signalingRequest<JoinResponse>(
      baseUrl,
      `/rooms/${encodeURIComponent(room)}/join`,
      { method: "POST", body: JSON.stringify({ maxPeers }) },
    );
    // The server gives the interval in milliseconds.
    const interval = Math.max(MIN_POLL_INTERVAL_MS, data.pollInterval || DEFAULT_POLL_INTERVAL_MS);
    return new SignalingClient(baseUrl, room, data.id, data.token, data.peers ?? [], interval);
  }

  /** Start polling for messages. */
  start() {
    if (this.started || this.stopped) return;

    this.started = true;
    this.timer = setTimeout(this.poll, 0);
  }

  /**
   * Send a message to another peer of the room.
   * Temporary errors are retried a few times.
   * @throws `SignalingHttpError` or `SignalingNetworkError`.
   */
  async send(to: string, type: string, payload: unknown): Promise<void> {
    for (let attempt = 0; ; attempt++) {
      if (this.stopped) return;

      try {
        await signalingRequest(this.baseUrl, `/rooms/${encodeURIComponent(this.room)}/send`, {
          method: "POST",
          headers: this.auth(),
          body: JSON.stringify({ to, type, payload }),
        });
        return;
      } catch (ex) {
        if (!isRetryableSignalingError(ex) || attempt >= SIGNALING_SEND_RETRIES) throw ex;

        await sleep(1000 * 2 ** attempt);
      }
    }
  }

  /**
   * Stop polling and leave the room. Safe to call several times.
   */
  leave() {
    if (this.stopped) return;

    this.stopped = true;
    clearTimeout(this.timer);
    // `keepalive` lets the request finish even if the page is being closed.
    fetch(`${this.baseUrl.replace(/\/+$/, "")}/rooms/${encodeURIComponent(this.room)}/leave`, {
      method: "POST",
      headers: this.auth(),
      keepalive: true,
    }).catch(() => {
      // The server removes silent peers after a while anyway.
    });
  }

  private readonly poll = async () => {
    if (this.stopped) return;

    let data: PollResponse | null = null;
    try {
      data = await signalingRequest<PollResponse>(
        this.baseUrl,
        `/rooms/${encodeURIComponent(this.room)}/poll?since=${this.since}`,
        { headers: this.auth() },
      );
      this.delay = this.pollInterval;
    } catch (ex) {
      if (this.stopped) return;

      if (!isRetryableSignalingError(ex)) {
        this.stopped = true;
        this.onError(ex instanceof Error ? ex : new Error(String(ex)));
        return;
      }
      this.delay = Math.min(this.delay * 2, MAX_POLL_BACKOFF_MS);
    }
    // The callbacks are called outside of the `try`, so their exceptions are not taken for HTTP errors.
    if (data) {
      this.peers = data.peers ?? [];
      for (const message of data.messages ?? []) {
        if (this.stopped) return;

        this.since = Math.max(this.since, message.id);
        this.onMessage(message);
      }
      if (this.stopped) return;

      this.onPeers(this.peers);
    }
    if (!this.stopped) this.timer = setTimeout(this.poll, this.delay);
  };

  private auth(): Record<string, string> {
    return { Authorization: `Bearer ${this.token}` };
  }
}
