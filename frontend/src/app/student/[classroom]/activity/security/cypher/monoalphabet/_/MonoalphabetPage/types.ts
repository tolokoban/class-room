import type { Guesses } from "../cipher";

/**
 * What the sub-components need to show the guesses of the student.
 */
export interface GuessesState {
  guesses: Guesses;
  /** Plain letters given to several encoded letters. */
  conflicts: Set<string>;
  /** Decryption table, only when the correction is shown (`discover` mode). */
  decrypt?: Record<string, string>;
  /** Encoded letter currently highlighted, if any. */
  selected: string | null;
}

/**
 * - `discover`: the guesses are shown as correct or wrong as soon as they are typed.
 * - `frequencies`: no correction, the student must rely on the frequencies.
 */
export type MonoalphabetMode = "discover" | "frequencies";
