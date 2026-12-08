import { Theme, ViewDialog } from "@tolokoban/ui";

import { useTranslation } from "./translation";

const $ = Theme.classNames;

export interface OutcomeProps {
  className?: string;
  /** Number of clicks of the student. */
  clicks: number;
  /** Minimal number of clicks, or `null` if it is not checked. */
  best: number | null;
  onRetry(): void;
  onContinue(): void;
}

/**
 * The selection is the expected one.
 * If the minimal number of clicks is checked and the student used more,
 * they must try again: they cannot skip the exercise.
 */
export function Outcome({ className, clicks, best, onRetry, onContinue }: OutcomeProps) {
  const tr = useTranslation();
  if (best !== null && clicks > best) {
    return (
      <ViewDialog
        className={$.join(className)}
        title={tr.shorterTitle}
        buttonValidate={{ children: tr.retry, onClick: onRetry }}
      >
        <p>{tr.shorter$(`${clicks}`)}</p>
        <p>{tr.best$(`${best}`)}</p>
      </ViewDialog>
    );
  }

  return (
    <ViewDialog
      className={$.join(className)}
      title={tr.successTitle}
      buttonValidate={{ children: tr.continue, onClick: onContinue }}
    >
      <p>{tr.success}</p>
      {best !== null && <p>{tr.optimal$(`${clicks}`)}</p>}
    </ViewDialog>
  );
}
