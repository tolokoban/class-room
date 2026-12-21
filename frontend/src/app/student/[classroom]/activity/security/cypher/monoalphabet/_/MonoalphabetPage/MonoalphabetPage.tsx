import { Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useTranslation } from "../translation";
import { EncodedText } from "./EncodedText";
import { FrequencyTabs } from "./FrequencyTabs";
import { useMonoalphabet } from "./hooks";
import { SubstitutionTable } from "./SubstitutionTable";

import Styles from "./MonoalphabetPage.module.css";

const $ = Theme.classNames;

export interface MonoalphabetPageProps {
  className?: string;
}

/**
 * Whole page of the activity: the encoded text on the left,
 * the substitution table and the frequencies (letters, pairs, doubles, help) on the right.
 */
export function MonoalphabetPage({ className }: MonoalphabetPageProps) {
  const tr = useTranslation();
  const {
    ref,
    state,
    encoded,
    frequencies,
    pairs,
    doubles,
    solved,
    reset,
    handleGuess,
    handleSelect,
  } = useMonoalphabet();
  return (
    <div ref={ref} className={$.join(className, Styles.monoalphabetPage)}>
      <header>
        <h1>
          <div>{tr.title}</div>
          <UiButton onClick={reset}>{tr.reset}</UiButton>
        </h1>
      </header>
      <main>
        <EncodedText text={encoded} state={state} onSelect={handleSelect} />
        <aside>
          <section>
            <h2>{tr.substitutions}</h2>
            <SubstitutionTable state={state} onGuess={handleGuess} onSelect={handleSelect} />
          </section>
          <FrequencyTabs
            frequencies={frequencies}
            pairs={pairs}
            doubles={doubles}
            state={state}
            onSelect={handleSelect}
          />
        </aside>
      </main>
      {solved && <div className={Styles.success}>{tr.success}</div>}
    </div>
  );
}
