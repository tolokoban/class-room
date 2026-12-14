import { isType } from "@tolokoban/type-guards";

import { MAX_CLIENT_ID_LENGTH } from "../constants";

/**
 * Messages exchanged through the signaling server, before the WebRTC connection is open.
 * Same protocol as `tgd2/lib/src/rtc/com/signaling/messages.ts`.
 *
 * The **teacher always starts the negotiation**: when they see a new peer in their room,
 * they send it an offer. Students never send offers: they wait for one and answer it.
 * This way, a student does not need to know which peer of the room is the teacher,
 * and a "ghost" peer left by a closed tab is harmless (it never sends offers).
 *
 * 1. teacher → student: `tgdcom.offer`  `{ sdp }`
 * 2. student → teacher: `tgdcom.answer` `{ sdp, clientId }`
 */

export const SIGNAL_OFFER = "tgdcom.offer";
export const SIGNAL_ANSWER = "tgdcom.answer";

export interface SignalOffer {
  sdp: string;
}

export interface SignalAnswer {
  sdp: string;
  clientId: string;
}

/** Type guard of the payload of a `tgdcom.offer` message. */
export function isSignalOffer(data: unknown): data is SignalOffer {
  return isType(data, { sdp: "string" });
}

/** Type guard of the payload of a `tgdcom.answer` message. */
export function isSignalAnswer(data: unknown): data is SignalAnswer {
  return (
    isType(data, { sdp: "string", clientId: "string" }) &&
    data.clientId.length > 0 &&
    data.clientId.length <= MAX_CLIENT_ID_LENGTH
  );
}
