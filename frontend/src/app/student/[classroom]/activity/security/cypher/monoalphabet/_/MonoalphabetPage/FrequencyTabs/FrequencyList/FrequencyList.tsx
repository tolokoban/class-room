import { Theme } from "@tolokoban/ui";

import type { LetterCount } from "../../../cipher";
import { useTranslation } from "../../../translation";
import type { GuessesState } from "../../types";

import Styles from "./FrequencyList.module.css";

const $ = Theme.classNames;

export interface FrequencyListProps {
  className?: string;
  /** Letters or pairs of letters, the most frequent first. */
  frequencies: LetterCount[];
  state: GuessesState;
  /** Called when a line is clicked. Omit it to make the lines not clickable. */
  onSelect?(letter: string): void;
}

/**
 * One line per letter (or pair of letters) of the encoded text: the letters, a bar proportional
 * to its number of occurrences, and this number.
 * A line is highlighted when it contains the selected letter.
 */
export function FrequencyList({ className, frequencies, state, onSelect }: FrequencyListProps) {
  const tr = useTranslation();
  const max = Math.max(1, ...frequencies.map(({ count }) => count));
  return (
    <div className={$.join(className, Styles.frequencyList)}>
      {frequencies.map(({ letter, count }) => (
        <div
          key={letter}
          data-selected={state.selected !== null && letter.includes(state.selected)}
          data-clickable={Boolean(onSelect)}
          title={tr.occurrences$(`${count}`)}
          onClick={() => onSelect?.(letter)}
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
