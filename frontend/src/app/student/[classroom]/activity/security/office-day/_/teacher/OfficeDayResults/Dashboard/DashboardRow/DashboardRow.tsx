import { IconRefresh, Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import type { StepDef } from "../../../../engine/scenario";
import type { StudentRowData } from "../../hooks";
import { useTranslation } from "../../translation";
import { useAlerts, useCurrentStep } from "./hooks";

import Styles from "./DashboardRow.module.css";

const $ = Theme.classNames;

export interface DashboardRowProps {
  className?: string;
  row: StudentRowData;
  steps: StepDef[];
  onRestart(): void;
  onPauseCode(): void;
}

/**
 * A student in the dashboard. "Pause code" is only enabled while the student is in a pause.
 */
export function DashboardRow({ className, row, steps, onRestart, onPauseCode }: DashboardRowProps) {
  const tr = useTranslation();
  const alerts = useAlerts(row, steps);
  const current = useCurrentStep(row, steps);

  return (
    <tr className={$.join(className, Styles.dashboardRow, row.urgent && Styles.urgent)}>
      <th>{row.nickname}</th>
      <td>{current}</td>
      <td className={Styles.password}>{row.password ?? tr.passwordUnknown}</td>
      <td className={Styles.alerts}>{alerts.join(" · ")}</td>
      <td className={Styles.actions}>
        <UiButton icon={IconRefresh} variant="text" onClick={onRestart}>
          {tr.restartButton}
        </UiButton>
        <UiButton enabled={Boolean(row.result?.pause)} onClick={onPauseCode}>
          {tr.pauseCode}
        </UiButton>
      </td>
    </tr>
  );
}
