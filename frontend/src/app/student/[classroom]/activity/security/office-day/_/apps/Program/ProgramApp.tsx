import { Theme, ViewSpinner } from "@tolokoban/ui";
import React from "react";

import type { OsWindow } from "../../engine/runtime";
import { useTranslation } from "../../translation";

import Styles from "./ProgramApp.module.css";

const $ = Theme.classNames;

export interface ProgramAppProps {
  className?: string;
  win: OsWindow;
}

/**
 * A program (or archive) that has been opened: it "runs", then the student learns
 * what a real malware could have done.
 */
export function ProgramApp({ className, win }: ProgramAppProps) {
  const tr = useTranslation();
  const name = win.target?.split("/").pop() ?? "";
  const [done, setDone] = React.useState(false);
  React.useEffect(() => {
    const id = window.setTimeout(() => setDone(true), 3000);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className={$.join(className, Styles.programApp)}>
      {done ? (
        <div className={Styles.warning}>
          <h2>⚠ {tr.programWarningTitle}</h2>
          <p>{tr.programWarning}</p>
        </div>
      ) : (
        <div>
          <ViewSpinner />
          <p>{tr.programRunning$(name)}</p>
        </div>
      )}
    </div>
  );
}
