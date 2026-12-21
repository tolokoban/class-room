import { Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { FrequencyList } from "../../../../monoalphabet/_/MonoalphabetPage/FrequencyTabs/FrequencyList";
import { MAX_KEY_LENGTH, MIN_KEY_LENGTH } from "../../vigenere";
import { useTranslation } from "../../translation";
import type { PageState } from "../hooks";
import { StepLayout } from "../StepLayout";
import { GroupDistances } from "./GroupDistances";
import { useStepDistances } from "./hooks";

import Styles from "./StepDistances.module.css";

const $ = Theme.classNames;

/** `<FrequencyList />` needs it, but nothing is selected here. */
const NO_SELECTION = { guesses: {}, selected: null };

export interface StepDistancesProps {
  className?: string;
  page: PageState;
}

/**
 * Step 2: explanations, then (after "Continuer") the distances of each group with their divisors,
 * the number of distances divisible by each length, and an input for the key length.
 * The length suggested by the table is never told: the student must guess it.
 */
export function StepDistances({ className, page }: StepDistancesProps) {
  const tr = useTranslation();
  const { divisors, value, valid, setValue, handlePrevious, handleNext } = useStepDistances(page);
  const revealed = page.state?.revealed ?? false;
  return (
    <StepLayout
      className={$.join(className, Styles.stepDistances)}
      step={2}
      title={tr.step2Title}
      onPrevious={handlePrevious}
      onNext={revealed ? handleNext : undefined}
      nextEnabled={valid}
    >
      <p>{tr.step2}</p>
      <p>{tr.step2How}</p>
      {!revealed && (
        <UiButton onClick={() => page.update({ revealed: true })}>{tr.compute}</UiButton>
      )}
      {revealed && (
        <>
          <h3>{tr.distancesTitle}</h3>
          {page.infos.map((info) => (
            <GroupDistances key={info.color} info={info} />
          ))}
          <h3>{tr.divisorsTitle}</h3>
          <FrequencyList frequencies={divisors} state={NO_SELECTION} />
          <p>{tr.step2Hint}</p>
          <label>
            <span>{tr.keyLengthLabel}</span>
            <input
              type="number"
              min={MIN_KEY_LENGTH}
              max={MAX_KEY_LENGTH}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && handleNext()}
            />
          </label>
        </>
      )}
    </StepLayout>
  );
}
