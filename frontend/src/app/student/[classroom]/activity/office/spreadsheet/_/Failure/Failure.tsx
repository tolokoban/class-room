import { Theme, ViewDialog } from "@tolokoban/ui";

import { type MissingFunction } from "../match";
import { type FormatError } from "../match-format";
import { type Notion, NotionList } from "../NotionList";
import { useSheetLocale } from "../Sheet";
import { useTranslation } from "./translation";

import Styles from "./Failure.module.css";

const $ = Theme.classNames;

export interface FailureProps {
  className?: string;
  /** Number of wrong formulas in the student's sheet. */
  wrongCount: number;
  /** Cells that should use functions, but use none (they are counted in `wrongCount`). */
  missingFunctions?: MissingFunction[];
  /** Error in the merged cells of the student's sheet, if any. */
  formatError?: FormatError | null;
  /** Notions needed to solve the exercise. */
  notions?: Notion[];
  onClose(): void;
}

/** Modal shown when some formulas (or merged cells) of the student's sheet are wrong. */
export function Failure({
  className,
  wrongCount,
  missingFunctions = [],
  formatError,
  notions,
  onClose,
}: FailureProps) {
  const tr = useTranslation();
  const locale = useSheetLocale();
  return (
    <ViewDialog
      className={$.join(className, Styles.failure)}
      title={tr.title}
      buttonValidate={{ children: tr.ok, onClick: onClose }}
    >
      {wrongCount > 0 && <p>{wrongCount === 1 ? tr.wrongOne : tr.wrongMany$(`${wrongCount}`)}</p>}
      {missingFunctions.map(({ key, functions }) => (
        <p key={key}>
          {functions.length === 1
            ? tr.missingFunction$(key, locale.functions[functions[0]])
            : tr.missingFunctions$(key, functions.map((name) => locale.functions[name]).join(", "))}
        </p>
      ))}
      {formatError && <p>{tr[formatError]}</p>}
      <NotionList notions={notions} />
    </ViewDialog>
  );
}
