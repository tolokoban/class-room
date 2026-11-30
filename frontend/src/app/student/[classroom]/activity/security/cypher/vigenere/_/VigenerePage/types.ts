import type { LetterCount } from "../../../monoalphabet/_/cipher";

/** A group of letters highlighted by the student (step 1), with its occurrences in the encoded text. */
export interface GroupInfo {
  /** Index of the color of the group (0 to `GROUP_COLORS - 1`). */
  color: number;
  /** The letters of the group. */
  group: string;
  /** Start of each occurrence in the encoded text. */
  positions: number[];
  /** Distances between each occurrence and the next one. */
  gaps: number[];
}

/** Message shown as a toast (step 1): an error about the last selection, or a hint. */
export interface ToastMessage {
  /** Different for each message, even with the same text: a new message restarts the toast. */
  id: number;
  type: "error" | "info";
  text: string;
}

/** The letters encrypted by one letter of the key (step 3). */
export interface StreamInfo {
  /** Letters of the stream, the most frequent first. */
  frequencies: LetterCount[];
  mostFrequent: string;
}

/** The stream whose key letter input has the focus (step 3). */
export interface FocusedStream {
  /** Number of streams (the key length guessed by the student). */
  length: number;
  /** Index of the stream (0 for the first letter of the key). */
  index: number;
  /** Most frequent encoded letter of the stream. */
  mostFrequent: string;
}
