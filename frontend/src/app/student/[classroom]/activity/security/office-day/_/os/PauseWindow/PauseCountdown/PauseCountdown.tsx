import { Theme } from "@tolokoban/ui";
import React from "react";

import { useRuntime } from "../../../context";
import { useTranslation } from "../../../translation";

import Styles from "./PauseCountdown.module.css";

const $ = Theme.classNames;

/** Seconds of the pause when there's no teacher to ask for the code. */
const PAUSE_DURATION = 30;

export interface PauseCountdownProps {
  className?: string;
}

/**
 * The pause without a teacher: a countdown, then a button to go back to work.
 */
export function PauseCountdown({ className }: PauseCountdownProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const [left, setLeft] = React.useState(PAUSE_DURATION);
  React.useEffect(() => {
    if (left <= 0) return;

    const id = window.setTimeout(() => setLeft(left - 1), 1000);
    return () => window.clearTimeout(id);
  }, [left]);

  return (
    <div className={$.join(className, Styles.pauseCountdown)}>
      <p>{tr.pauseNoTeacher}</p>
      {left > 0 ? (
        <strong>{left}</strong>
      ) : (
        <button type="button" onClick={() => runtime.endPause()}>
          {tr.pauseBack}
        </button>
      )}
    </div>
  );
}
