import { Theme } from "@tolokoban/ui";

import { ALPHABET, getGuessStatus } from "../../cipher";
import { useTranslation } from "../../translation";
import type { GuessesState } from "../types";

import Styles from "./SubstitutionTable.module.css";

const $ = Theme.classNames;

/** A to M, then N to Z. */
const HALVES = [ALPHABET.slice(0, 13).split(""), ALPHABET.slice(13).split("")];

export interface SubstitutionTableProps {
  className?: string;
  state: GuessesState;
  onGuess(letter: string, value: string): void;
  onSelect(letter: string): void;
}

/**
 * Four rows of 13 columns: the encoded letters A to M, an input for each of them,
 * then the encoded letters N to Z and their inputs.
 */
export function SubstitutionTable({ className, state, onGuess, onSelect }: SubstitutionTableProps) {
  const tr = useTranslation();
  const { guesses, conflicts, decrypt, selected } = state;
  return (
    <div className={$.join(className, Styles.substitutionTable)}>
      {HALVES.map((letters) => [
        ...letters.map((letter) => (
          <div key={letter} data-selected={letter === selected} onClick={() => onSelect(letter)}>
            {letter}
          </div>
        )),
        ...letters.map((letter) => (
          <input
            key={`input-${letter}`}
            data-letter={letter}
            data-status={getGuessStatus(letter, guesses, conflicts, decrypt)}
            aria-label={tr.guessFor$(letter)}
            title={conflicts.has(guesses[letter]) ? tr.conflict$(guesses[letter]) : undefined}
            value={guesses[letter] ?? ""}
            maxLength={2}
            spellCheck={false}
            autoComplete="off"
            onFocus={(event) => {
              event.target.select();
              onSelect(letter);
            }}
            onChange={(event) => onGuess(letter, event.target.value)}
          />
        )),
      ])}
    </div>
  );
}
