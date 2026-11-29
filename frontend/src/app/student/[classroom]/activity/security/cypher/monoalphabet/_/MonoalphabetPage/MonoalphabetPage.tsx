import { Theme, ViewButton } from "@tolokoban/ui";

import { useTranslation } from "../translation";
import { EncodedText } from "./EncodedText";
import { FrequencyList } from "./FrequencyList";
import { useMonoalphabet } from "./hooks";
import { SubstitutionTable } from "./SubstitutionTable";
import type { MonoalphabetMode } from "./types";

import Styles from "./MonoalphabetPage.module.css";

const $ = Theme.classNames;

export interface MonoalphabetPageProps {
  className?: string;
  mode: MonoalphabetMode;
}

/**
 * Whole page of the activity: the encoded text on the left,
 * the substitution table and the frequencies of the letters on the right.
 */
export function MonoalphabetPage({ className, mode }: MonoalphabetPageProps) {
  const tr = useTranslation();
  const { ref, state, encoded, frequencies, solved, reset, handleGuess, handleSelect } =
    useMonoalphabet(mode);
  return (
    <div ref={ref} className={$.join(className, Styles.monoalphabetPage)}>
      <header>
        <h1>
          <div>{mode === "discover" ? tr.titleDiscover : tr.titleFrequencies}</div>
          <ViewButton onClick={reset}>{tr.reset}</ViewButton>
        </h1>
      </header>
      <main>
        <EncodedText text={encoded} state={state} onSelect={handleSelect} />
        <aside>
          <section>
            <h2>{tr.substitutions}</h2>
            <SubstitutionTable state={state} onGuess={handleGuess} onSelect={handleSelect} />
          </section>
          <section>
            <h2>{tr.frequencies}</h2>
            <FrequencyList frequencies={frequencies} state={state} onSelect={handleSelect} />
          </section>
        </aside>
      </main>
      {solved && <div className={Styles.success}>{tr.success}</div>}
    </div>
  );
}
