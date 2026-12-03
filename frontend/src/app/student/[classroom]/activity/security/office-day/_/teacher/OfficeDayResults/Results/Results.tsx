import { Theme } from "@tolokoban/ui";

import type { StepDef } from "../../../engine/scenario";
import type { StudentRowData } from "../hooks";
import { useTranslation } from "../translation";
import { OutcomeButton } from "./OutcomeButton";

import Table from "../table.module.css";

const $ = Theme.classNames;

export interface ResultsProps {
  className?: string;
  rows: StudentRowData[];
  steps: StepDef[];
  /** A click on the outcome of a step: show what went right or wrong. */
  onStep(row: StudentRowData, step: StepDef): void;
}

/**
 * The outcome of every step, for every student. Click a symbol to get its explanation.
 */
export function Results({ className, rows, steps, onStep }: ResultsProps) {
  const tr = useTranslation();

  return (
    <div className={$.join(className, Table.scroll)}>
      <table>
        <thead>
          <tr>
            <th>{tr.student}</th>
            {steps.map((step) => (
              <th key={step.id}>{step.num}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.nickname}>
              <th>{row.nickname}</th>
              {steps.map((step) => (
                <OutcomeButton
                  key={step.id}
                  record={row.result?.steps[step.id]}
                  onClick={() => onStep(row, step)}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
