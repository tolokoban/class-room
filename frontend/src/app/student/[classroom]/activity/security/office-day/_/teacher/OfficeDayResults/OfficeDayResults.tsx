import { Theme, ViewButton, ViewSpinner, ViewTab, ViewTabs } from "@tolokoban/ui";

import { useText } from "../../context";
import type { Scenario } from "../../engine/scenario";
import { Dashboard } from "./Dashboard";
import { useOfficeDayResults } from "./hooks";
import { Results } from "./Results";
import { useTranslation } from "./translation";

import Styles from "./OfficeDayResults.module.css";

const $ = Theme.classNames;

export interface OfficeDayResultsProps {
  className?: string;
  classroom: string;
  scenario: Scenario;
  onBack(): void;
}

/**
 * Results of a day, live, in two tabs:
 * - the dashboard: where each student is, their password, the alerts, and the actions
 *   (restart the day, show a pause code);
 * - the results: the outcome of each step, with an explanation on click.
 */
export function OfficeDayResults({
  className,
  classroom,
  scenario,
  onBack,
}: OfficeDayResultsProps) {
  const tr = useTranslation();
  const t = useText();
  const data = useOfficeDayResults(classroom, scenario);

  return (
    <div className={$.join(className, Styles.officeDayResults)}>
      <header>
        <h1>{t(scenario.title)}</h1>
        <ViewButton color="secondary-5" onClick={onBack}>
          {tr.back}
        </ViewButton>
      </header>
      {data.isLoading && <ViewSpinner />}
      {!data.isLoading && data.rows.length === 0 && <p>{tr.none}</p>}
      {data.rows.length > 0 && (
        <ViewTabs className={Styles.tabs}>
          <ViewTab key="dashboard" label={tr.tabDashboard}>
            <Dashboard
              rows={data.rows}
              steps={data.steps}
              onRestart={data.restart}
              onPauseCode={data.showPauseCode}
            />
          </ViewTab>
          <ViewTab key="results" label={tr.tabResults}>
            <Results rows={data.rows} steps={data.steps} onStep={data.showStep} />
          </ViewTab>
        </ViewTabs>
      )}
    </div>
  );
}
