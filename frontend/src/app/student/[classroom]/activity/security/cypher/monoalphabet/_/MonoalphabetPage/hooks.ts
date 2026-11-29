import React from "react";

import {
  countLetters,
  countPairs,
  encode,
  type Guesses,
  isSolved,
  makeDecryptionTable,
  makeRandomKey,
  normalizeText,
} from "../cipher";
import { TEXT } from "../text";
import type { GuessesState } from "./types";

/**
 * State of the activity: a random key (new at each mount and each reset),
 * the encoded text, its frequencies of letters, of pairs of letters and of double letters, and the guesses of the student.
 * Beware: `ref` must be attached to the root element, it is used to focus the input
 * of the selected letter.
 */
export function useMonoalphabet() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [key, setKey] = React.useState(() => makeRandomKey());
  const [guesses, setGuesses] = React.useState<Guesses>({});
  const [selected, setSelected] = React.useState<string | null>(null);
  const encoded = React.useMemo(() => encode(normalizeText(TEXT), key), [key]);
  const frequencies = React.useMemo(() => countLetters(encoded), [encoded]);
  const pairs = React.useMemo(() => countPairs(encoded), [encoded]);
  const doubles = React.useMemo(
    () => pairs.filter(({ letter }) => letter[0] === letter[1]),
    [pairs],
  );
  const decrypt = React.useMemo(() => makeDecryptionTable(key), [key]);
  const state: GuessesState = {
    guesses,
    selected,
  };
  return {
    ref,
    state,
    encoded,
    frequencies,
    pairs,
    doubles,
    solved: isSolved(frequencies, guesses, decrypt),
    /** Starts over with a new key and an empty table. */
    reset: () => {
      setKey(makeRandomKey());
      setGuesses({});
      setSelected(null);
    },
    /** Keeps only the last letter typed in the input of the encoded letter `letter`. */
    handleGuess: (letter: string, value: string) => {
      const plain = normalizeText(value)
        .replace(/[^A-Z]/g, "")
        .slice(-1);
      setGuesses((current) => ({ ...current, [letter]: plain }));
    },
    /** Highlights `letter` in the text and in the list, and focuses its input. */
    handleSelect: (letter: string) => {
      setSelected(letter);
      ref.current?.querySelector<HTMLInputElement>(`input[data-letter="${letter}"]`)?.focus();
    },
  };
}
