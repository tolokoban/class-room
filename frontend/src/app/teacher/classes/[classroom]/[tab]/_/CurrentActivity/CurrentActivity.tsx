import { Theme, ViewSpinner } from "@tolokoban/ui";

import { useCurrentActivity } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./CurrentActivity.module.css";

const $ = Theme.classNames;

export interface CurrentActivityProps {
  className?: string;
  /** Code of the class room. */
  classroom: string;
}

/** Name and code of the current activity of a class room. */
export function CurrentActivity({ className, classroom }: CurrentActivityProps) {
  const tr = useTranslation();
  const current = useCurrentActivity(classroom);

  return (
    <div className={$.join(className, Styles.currentActivity)}>
      {current.isLoading && <ViewSpinner padding={0} />}
      {current.error && <span className={Styles.error}>{current.error.message}</span>}
      {current.code === null && <em>{tr.none}</em>}
      {current.name && <strong>{current.name}</strong>}
      {current.code && <code>{current.code}</code>}
    </div>
  );
}
