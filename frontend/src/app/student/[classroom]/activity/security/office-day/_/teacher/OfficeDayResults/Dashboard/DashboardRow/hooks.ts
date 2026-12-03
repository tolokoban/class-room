import type { StepDef } from "../../../../engine/scenario";
import type { StudentRowData } from "../../hooks";
import { useTranslation } from "../../translation";

/** @returns The alerts of a student: stuck, away (pause). Leaving fullscreen isn't reported. */
export function useAlerts(row: StudentRowData, steps: StepDef[]): string[] {
  const tr = useTranslation();
  const result = row.result;
  if (!result || result.finished) return [];

  const minutes = (since: number) => `${Math.max(0, Math.floor((Date.now() - since) / 60000))}`;
  const alerts: string[] = [];
  if (result.pause) alerts.push(tr.away$(minutes(result.pause.since)));
  if (result.stuck) {
    const step = steps.find((item) => item.id === result.stuck?.step);
    alerts.push(tr.stuck$(`${step?.num ?? "?"}`, minutes(result.stuck.since)));
  }
  return alerts;
}

/** @returns Where the student is: "Introduction", "Over", or the numbers of the steps in progress. */
export function useCurrentStep(row: StudentRowData, steps: StepDef[]): string {
  const tr = useTranslation();
  if (!row.result) return tr.introduction;
  if (row.result.finished) return tr.dayOver;

  return row.running
    .map((id) => steps.find((step) => step.id === id)?.num)
    .filter((num) => num !== undefined)
    .join(", ");
}
