import { Theme } from "@tolokoban/ui";

import type { StepDef } from "../../../engine/scenario";
import type { StudentRowData } from "../hooks";
import { useTranslation } from "../translation";
import { DashboardRow } from "./DashboardRow";

import Table from "../table.module.css";

const $ = Theme.classNames;

export interface DashboardProps {
  className?: string;
  rows: StudentRowData[];
  steps: StepDef[];
  onRestart(row: StudentRowData): void;
  onPauseCode(row: StudentRowData): void;
}

/**
 * The live view of the class: where each student is, their password, the alerts,
 * and the actions (restart the day, show a pause code).
 */
export function Dashboard({ className, rows, steps, onRestart, onPauseCode }: DashboardProps) {
  const tr = useTranslation();

  return (
    <div className={$.join(className, Table.scroll)}>
      <table>
        <thead>
          <tr>
            <th>{tr.student}</th>
            <th>{tr.currentStep}</th>
            <th>{tr.password}</th>
            <th>{tr.alerts}</th>
            <th>{tr.actions}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <DashboardRow
              key={row.nickname}
              row={row}
              steps={steps}
              onRestart={() => onRestart(row)}
              onPauseCode={() => onPauseCode(row)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
