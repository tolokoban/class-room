/**
 * Constants of the screen sharing. Durations end with `_MS` (milliseconds).
 */

export const SIGNALING_URL = "https://signal.tolokoban.org";

/** Free public STUN servers, used to discover our public address. */
export const ICE_SERVERS: RTCIceServer[] = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun.cloudflare.com:3478" },
];

/**
 * Maximum number of peers in a room of the signaling server (its upper bound).
 * The students leave the room as soon as they are connected, so it is not a limit
 * on the number of viewers.
 */
export const MAX_PEERS_PER_ROOM = 32;

/** Longest client id accepted in an answer. */
export const MAX_CLIENT_ID_LENGTH = 64;

/** Polling intervals of the signaling server. */
export const MIN_POLL_INTERVAL_MS = 250;
export const DEFAULT_POLL_INTERVAL_MS = 1000;
export const MAX_POLL_BACKOFF_MS = 10_000;

/** Number of retries of a signaling message that failed with a temporary error (429, network...). */
export const SIGNALING_SEND_RETRIES = 3;

/** Maximum time to wait for the ICE candidates to be gathered. */
export const ICE_GATHERING_TIMEOUT_MS = 5000;

/** Time given to a student to answer an offer, and to the connection to open. */
export const NEGOTIATION_TIMEOUT_MS = 20_000;

/** Time a student waits for the offer of the teacher. */
export const OFFER_TIMEOUT_MS = 20_000;

/**
 * Before joining the signaling room, a student waits a random delay up to this value.
 * When all the students accept the sharing at the same time, this spreads their requests
 * (the signaling server limits the requests per IP address, and a school has only one).
 */
export const JOIN_JITTER_MS = 3000;

/** Delay between two heartbeats of the teacher (see `class/screen-set`, timeout: 60 seconds). */
export const HEARTBEAT_INTERVAL_MS = 20_000;

/**
 * Encoding of the video sent to each student.
 * Screen content is mostly static text: a low frame rate and bitrate are enough,
 * and they keep the CPU of the teacher's computer low (one encoding per student).
 */
export const VIDEO_MAX_BITRATE = 1_000_000;
export const VIDEO_MAX_FRAMERATE = 15;

/** Label of the data channel used to detect the end of the sharing. */
export const CONTROL_CHANNEL_LABEL = "screen-control";
