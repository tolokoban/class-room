import { Theme } from "@tolokoban/ui";

import { Md } from "@/components/Md";
import { useText } from "../../../context";
import { BAD_OUTCOMES, GOOD_OUTCOMES } from "../../../engine/outcomes";
import type { StepDef } from "../../../engine/scenario";
import { useLabels } from "../../../labels";
import { useTranslation } from "../../../translation";
import type { StepRecord } from "../../../types";

import Styles from "./ReportStep.module.css";

const $ = Theme.classNames;

export interface ReportStepProps {
  className?: string;
  step: StepDef;
  record: StepRecord | undefined;
}

/**
 * One step of the end-of-day report: its outcome (colored), the details and the explanation.
 */
export function ReportStep({ className, step, record }: ReportStepProps) {
  const tr = useTranslation();
  const t = useText();
  const labels = useLabels();
  const outcome = record?.outcome;
  const tone =
    outcome && GOOD_OUTCOMES.includes(outcome)
      ? Styles.good
      : outcome && BAD_OUTCOMES.includes(outcome)
        ? Styles.bad
        : undefined;

  return (
    <section className={$.join(className, Styles.reportStep, tone)}>
      <header>
        <span>
          {step.num}. {t(step.title)}
        </span>
        <strong>{labels.outcome(outcome)}</strong>
      </header>
      <div>
        {(record?.detail?.length ?? 0) > 0 && (
          <ul>
            {record?.detail?.map((detail) => (
              <li key={detail}>{labels.detail(detail)}</li>
            ))}
          </ul>
        )}
        {record?.work !== undefined && <p>{record.work ? tr.workRight : tr.workWrong}</p>}
        <Md value={t(step.explanation)} />
      </div>
    </section>
  );
}
