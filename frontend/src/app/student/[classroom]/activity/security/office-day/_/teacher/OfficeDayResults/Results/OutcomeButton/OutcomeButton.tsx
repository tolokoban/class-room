import { Theme } from "@tolokoban/ui";

import type { StepRecord } from "../../../../types";
import { TONE_SYMBOLS, toneOf } from "../../tone";

import Styles from "./OutcomeButton.module.css";

const $ = Theme.classNames;

export interface OutcomeButtonProps {
  className?: string;
  record: StepRecord | undefined;
  onClick(): void;
}

/**
 * The outcome of a step for a student (✔, ✖ or !): click it for the explanation.
 * A step in progress shows "…", a step not reached is empty.
 */
export function OutcomeButton({ className, record, onClick }: OutcomeButtonProps) {
  const outcome = record?.outcome;
  if (!outcome) {
    return (
      <td className={$.join(className, Styles.outcomeButton)}>
        {record?.status === "running" ? "…" : ""}
      </td>
    );
  }
  const tone = toneOf(outcome);
  return (
    <td className={$.join(className, Styles.outcomeButton)}>
      <button type="button" className={Styles[tone]} onClick={onClick}>
        {TONE_SYMBOLS[tone]}
      </button>
    </td>
  );
}
