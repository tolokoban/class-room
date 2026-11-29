import { Theme, ViewTab, ViewTabs } from "@tolokoban/ui";

import type { LetterCount } from "../../cipher";
import { useTranslation } from "../../translation";
import type { GuessesState } from "../types";
import { FrequencyList } from "./FrequencyList";
import { HelpPanel } from "./HelpPanel";

import Styles from "./FrequencyTabs.module.css";

const $ = Theme.classNames;

export interface FrequencyTabsProps {
  className?: string;
  /** Letters of the encoded text, the most frequent first. */
  frequencies: LetterCount[];
  /** Pairs of letters of the encoded text, the most frequent first. */
  pairs: LetterCount[];
  /** Double letters ("LL", "SS"…) of the encoded text, the most frequent first. */
  doubles: LetterCount[];
  state: GuessesState;
  onSelect(letter: string): void;
}

/**
 * Four tabs: occurrences of each letter, occurrences of each pair of letters,
 * occurrences of each double letter ("LL", "SS"…),
 * and the most frequent letters and pairs in the language of the user.
 */
export function FrequencyTabs({
  className,
  frequencies,
  pairs,
  doubles,
  state,
  onSelect,
}: FrequencyTabsProps) {
  const tr = useTranslation();
  return (
    <ViewTabs className={$.join(className, Styles.frequencyTabs)} color="neutral-9">
      <ViewTab key="letters" label={tr.tabLetters}>
        <FrequencyList frequencies={frequencies} state={state} onSelect={onSelect} />
      </ViewTab>
      <ViewTab key="pairs" label={tr.tabPairs}>
        <FrequencyList frequencies={pairs} state={state} />
      </ViewTab>
      <ViewTab key="doubles" label={tr.tabDoubles}>
        <FrequencyList frequencies={doubles} state={state} />
      </ViewTab>
      <ViewTab key="help" label={tr.tabHelp}>
        <HelpPanel />
      </ViewTab>
    </ViewTabs>
  );
}
