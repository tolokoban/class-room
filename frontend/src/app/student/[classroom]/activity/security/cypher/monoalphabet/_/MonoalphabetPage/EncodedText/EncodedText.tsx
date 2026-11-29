import { Theme } from "@tolokoban/ui";

import type { GuessesState } from "../types";
import { EncodedWord } from "./EncodedWord";

import Styles from "./EncodedText.module.css";

const $ = Theme.classNames;

export interface EncodedTextProps {
  className?: string;
  text: string;
  state: GuessesState;
  onSelect(letter: string): void;
}

/**
 * The encoded text, in monospace. Each encoded letter is replaced by the plain letter guessed by the student.
 * Clicking a letter selects it.
 */
export function EncodedText({ className, text, state, onSelect }: EncodedTextProps) {
  return (
    <div
      className={$.join(className, Styles.encodedText)}
      onClick={(event) => {
        const cell = (event.target as HTMLElement).closest<HTMLElement>("[data-letter]");
        if (cell?.dataset.letter) onSelect(cell.dataset.letter);
      }}
    >
      {text.split("\n").map((line, lineIndex) => (
        <p key={lineIndex}>
          {line
            .split(" ")
            .filter((word) => word.length > 0)
            .map((word, wordIndex) => (
              <EncodedWord key={wordIndex} word={word} state={state} />
            ))}
        </p>
      ))}
    </div>
  );
}
