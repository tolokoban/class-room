import { Theme, ViewSpinner } from "@tolokoban/ui";

import { RuntimeContext } from "../context";
import type { Scenario } from "../engine/scenario";
import { Desktop } from "../os/Desktop";
import { DayReport } from "./DayReport";
import { useOfficeDay } from "./hooks";
import { Introduction } from "./Introduction";

import Styles from "./OfficeDay.module.css";

const $ = Theme.classNames;

export interface OfficeDayProps {
  className?: string;
  scenario: Scenario;
  /** Opens the results page of this day (teachers only). */
  onResults?(): void;
}

/**
 * A day at the office: the introduction, then the fake OS, then the end-of-day report.
 */
export function OfficeDay({ className, scenario, onResults }: OfficeDayProps) {
  const { runtime, phase } = useOfficeDay(scenario);
  if (!runtime) {
    return (
      <div className={$.join(className, Styles.officeDay)}>
        <ViewSpinner />
      </div>
    );
  }
  return (
    <RuntimeContext.Provider value={runtime}>
      <div className={$.join(className, Styles.officeDay)}>
        {phase === "introduction" && <Introduction onResults={onResults} />}
        {phase === "day" && <Desktop />}
        {phase === "report" && <DayReport onResults={onResults} />}
      </div>
    </RuntimeContext.Provider>
  );
}
