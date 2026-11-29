import { Theme } from "@tolokoban/ui";

import type { LetterCount } from "../../cipher";
import { useTranslation } from "../../translation";
import type { GuessesState } from "../types";

import Styles from "./FrequencyList.module.css";

const $ = Theme.classNames;

export interface FrequencyListProps {
  className?: string;
  /** Most frequent letter first. */
  frequencies: LetterCount[];
  state: GuessesState;
  onSelect(letter: string): void;
}

/**
 * One line per letter of the encoded text: the letter, a bar proportional to its
 * number of occurrences, and this number.
 */
export function FrequencyList({ className, frequencies, state, onSelect }: FrequencyListProps) {
  const tr = useTranslation();
  const max = Math.max(1, ...frequencies.map(({ count }) => count));
  return (
    <div className={$.join(className, Styles.frequencyList)}>
      {frequencies.map(({ letter, count }) => (
        <div
          key={letter}
          data-selected={letter === state.selected}
          title={tr.occurrences$(`${count}`)}
          onClick={() => onSelect(letter)}
        >
          <b>{letter}</b>
          <div>
            <div style={{ width: `${(100 * count) / max}%` }} />
          </div>
          <span>{count}</span>
        </div>
      ))}
    </div>
  );
}
