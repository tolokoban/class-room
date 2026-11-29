import type { Guesses } from "../cipher";

/**
 * What the sub-components need to show the guesses of the student.
 */
export interface GuessesState {
  guesses: Guesses;
  /** Encoded letter currently highlighted, if any. */
  selected: string | null;
}
