import { Theme, ViewPanel } from "@tolokoban/ui";

import { Md } from "@/components/Md";
import { UiButton } from "@/components/UiButton";
import { useText } from "../../../context";
import type { StepDef } from "../../../engine/scenario";
import { useLabels } from "../../../labels";
import { useTranslation as useOsTranslation } from "../../../translation";
import type { StepRecord } from "../../../types";
import { toneOf } from "../tone";
import { useTranslation } from "../translation";

import Styles from "./StepDialog.module.css";

const $ = Theme.classNames;

export interface StepDialogProps {
  className?: string;
  nickname: string;
  step: StepDef;
  record: StepRecord | undefined;
  onClose(): void;
}

/**
 * What a student did at a step, in three sections: the description of the step, the result
 * (outcome, details like the data sent to the AI or the criteria of the password, whether the
 * reply was right) and the explanation.
 */
export function StepDialog({ className, nickname, step, record, onClose }: StepDialogProps) {
  const tr = useTranslation();
  const trOs = useOsTranslation();
  const t = useText();
  const labels = useLabels();
  const outcome = record?.outcome;

  return (
    <ViewPanel className={$.join(className, Styles.stepDialog)} color="neutral-9">
      <small>{nickname}</small>
      <h1>
        {step.num}. {t(step.title)}
      </h1>
      <h2>{tr.description}</h2>
      <Md value={t(step.description)} />
      <h2>{tr.result}</h2>
      <p className={$.join(Styles.outcome, outcome && Styles[toneOf(outcome)])}>
        {labels.outcome(outcome)}
      </p>
      {(record?.detail?.length ?? 0) > 0 && (
        <ul>
          {record?.detail?.map((detail) => (
            <li key={detail}>{labels.detail(detail)}</li>
          ))}
        </ul>
      )}
      {record?.work !== undefined && <p>{record.work ? trOs.workRight : trOs.workWrong}</p>}
      <h2>{tr.explanation}</h2>
      <Md value={t(step.explanation)} />
      <footer>
        <UiButton onClick={onClose}>{tr.close}</UiButton>
      </footer>
    </ViewPanel>
  );
}
