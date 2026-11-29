import { Theme } from "@tolokoban/ui";

import { getGuessStatus, isLetter } from "../../../cipher";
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
 * Each character is a cell: the encoded character on top, the guess of the student below.
 */
export function EncodedWord({ className, word, state }: EncodedWordProps) {
  const { guesses, conflicts, decrypt, selected } = state;
  return (
    <span className={$.join(className, Styles.encodedWord)}>
      {word.split("").map((char, index) =>
        isLetter(char) ? (
          <span
            key={index}
            data-letter={char}
            data-status={getGuessStatus(char, guesses, conflicts, decrypt)}
            data-selected={char === selected}
          >
            <span>{char}</span>
            <span>{guesses[char] || " "}</span>
          </span>
        ) : (
          <span key={index}>
            <span>{char}</span>
            <span>{" "}</span>
          </span>
        ),
      )}
    </span>
  );
}
