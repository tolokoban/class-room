import { ICE_GATHERING_TIMEOUT_MS } from "./constants";

/** Resolves after `ms` milliseconds. */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const ROOM_ID_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

/**
 * @returns A random room id for the signaling server: 24 characters among "A-Z a-z 0-9",
 * long enough to be impossible to guess (it matches `SCREEN_ROOM_PATTERN` of the backend).
 */
export function makeRoomId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  return Array.from(bytes, (byte) => ROOM_ID_CHARS[byte % ROOM_ID_CHARS.length]).join("");
}

/**
 * Resolves when all the ICE candidates have been gathered (or after a timeout),
 * so the local description is complete and can be sent in one signaling message.
 *
 * We don't use "trickle ICE": it takes a bit longer (usually less than a second),
 * but it divides the number of requests to the signaling server, which has a rate limit per IP.
 */
export function waitForIceGathering(connection: RTCPeerConnection): Promise<void> {
  return new Promise((resolve) => {
    if (connection.iceGatheringState === "complete") {
      resolve();
      return;
    }
    const done = () => {
      clearTimeout(timer);
      connection.removeEventListener("icegatheringstatechange", check);
      resolve();
    };
    const check = () => {
      if (connection.iceGatheringState === "complete") done();
    };
    const timer = setTimeout(done, ICE_GATHERING_TIMEOUT_MS);
    connection.addEventListener("icegatheringstatechange", check);
  });
}

/**
 * @returns The complete local SDP, once the ICE candidates have been gathered.
 * @throws If there is no local description.
 */
export async function getLocalSdp(connection: RTCPeerConnection): Promise<string> {
  await waitForIceGathering(connection);
  const sdp = connection.localDescription?.sdp;
  if (!sdp) throw new Error("Unable to create the WebRTC session description!");

  return sdp;
}
