import { Theme } from "@tolokoban/ui";

import { isLetter } from "../../../cipher";
import type { GuessesState } from "../../types";

import Styles from "./EncodedWord.module.css";

const $ = Theme.classNames;

export interface EncodedWordProps {
  className?: string;
  word: string;
  state: GuessesState;
}

/**
 * A word of the encoded text (never split across two lines).
 * Each encoded letter is replaced by the plain letter guessed by the student, if any.
 * Beware: the cells keep the *encoded* letter in `data-letter`, used to select it on click.
 */
export function EncodedWord({ className, word, state }: EncodedWordProps) {
  const { guesses, selected } = state;
  return (
    <span className={$.join(className, Styles.encodedWord)}>
      {word.split("").map((char, index) =>
        isLetter(char) ? (
          <span
            key={index}
            data-letter={char}
            data-guessed={Boolean(guesses[char])}
            data-selected={char === selected}
          >
            {guesses[char] || char}
          </span>
        ) : (
          <span key={index}>{char}</span>
        ),
      )}
    </span>
  );
}
