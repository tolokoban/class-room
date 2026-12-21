import { Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useRuntime } from "../../context";
import { useTranslation } from "../../translation";
import { ReportStep } from "./ReportStep";

import Styles from "./DayReport.module.css";

const $ = Theme.classNames;

export interface DayReportProps {
  className?: string;
  onResults?(): void;
}

/**
 * The end-of-day report: for each step, what happened and why.
 */
export function DayReport({ className, onResults }: DayReportProps) {
  const tr = useTranslation();
  const runtime = useRuntime();
  const steps = [...runtime.scenario.steps].sort((a, b) => a.num - b.num);

  return (
    <div className={$.join(className, Styles.dayReport)}>
      <article>
        <h1>{tr.reportTitle}</h1>
        <p>{tr.reportIntro}</p>
        {onResults && <UiButton onClick={onResults}>{tr.results}</UiButton>}
        {steps.map((step) => (
          <ReportStep key={step.id} step={step} record={runtime.result?.steps[step.id]} />
        ))}
      </article>
    </div>
  );
}
