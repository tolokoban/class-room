import { useModal } from "@tolokoban/ui";
import React from "react";

import { useConfirm } from "@/components/Confirm";
import { Notif } from "@/components/Notification";
import { useServiceActivityClear, useServiceActivityResultAll } from "@/service/hooks/activity";
import { PAUSE_CODES_ACCEPTED, pauseCode } from "../../engine/pause-code";
import { parseResult } from "../../engine/result";
import type { Scenario, StepDef } from "../../engine/scenario";
import type { DayResult } from "../../types";
import { PauseCodeDialog } from "./PauseCodeDialog";
import { StepDialog } from "./StepDialog";
import { useTranslation } from "./translation";

/** Delay (in msec) between two reloads of the results. */
const REFRESH_INTERVAL = 3000;

export interface StudentRowData {
  nickname: string;
  result: DayResult | null;
  /** Ids of the steps in progress. */
  running: string[];
  /**
   * Current password of the student (the temporary one until it's changed),
   * or `null` if it has been changed but isn't known (result saved by an older version).
   */
  password: string | null;
  /** Does the student need the teacher (pause, stuck)? */
  urgent: boolean;
}

/**
 * @returns The results of the students for a day, reloaded every few seconds,
 * and the actions of the teacher (restart a day, show a pause code, explain a step).
 */
export function useOfficeDayResults(classroom: string, scenario: Scenario) {
  const results = useServiceActivityResultAll(classroom, scenario.activityCode);
  usePolling(results.refresh);
  const rows = Object.entries(results.data ?? {})
    .map(([nickname, json]) => makeRow(scenario, nickname, json))
    .sort((a, b) => Number(b.urgent) - Number(a.urgent) || a.nickname.localeCompare(b.nickname));
  return {
    isLoading: results.isLoading,
    steps: [...scenario.steps].sort((a, b) => a.num - b.num),
    rows,
    restart: useRestart(classroom, scenario),
    showPauseCode: useShowPauseCode(classroom, scenario),
    showStep: useShowStep(),
  };
}

/** @returns The handler of "Restart": confirm, then delete the result of the student. */
function useRestart(classroom: string, scenario: Scenario) {
  const tr = useTranslation();
  const confirm = useConfirm();
  const clear = useServiceActivityClear();
  return async (row: StudentRowData) => {
    const confirmed = await confirm({
      title: tr.restart,
      content: tr.restartConfirm$(row.nickname),
    });
    if (!confirmed) return;

    try {
      await clear.mutate({
        classroomCode: classroom,
        activityCode: scenario.activityCode,
        nickname: row.nickname,
      });
    } catch (error) {
      Notif.error(`${error}`);
    }
  };
}

/**
 * @returns The handler of "Pause code": it shows the next code of the pause of the student
 * (the student's OS accepts the first `PAUSE_CODES_ACCEPTED` ones).
 */
function useShowPauseCode(classroom: string, scenario: Scenario) {
  const modal = useModal();
  const counters = React.useRef(new Map<string, number>());
  return (row: StudentRowData) => {
    const pause = row.result?.pause;
    if (!pause) return;

    const key = `${row.nickname}/${pause.since}`;
    const index = ((counters.current.get(key) ?? -1) + 1) % PAUSE_CODES_ACCEPTED;
    counters.current.set(key, index);
    const code = pauseCode(
      {
        classroomCode: classroom,
        activityCode: scenario.activityCode,
        nickname: row.nickname,
        step: pause.step,
        since: pause.since,
      },
      index,
    );
    const hide = modal.show({
      content: <PauseCodeDialog nickname={row.nickname} code={code} onClose={() => hide()} />,
    });
  };
}

/** @returns The handler of a click on the outcome of a step: a dialog explains it. */
function useShowStep() {
  const modal = useModal();
  return (row: StudentRowData, step: StepDef) => {
    const hide = modal.show({
      content: (
        <StepDialog
          nickname={row.nickname}
          step={step}
          record={row.result?.steps[step.id]}
          onClose={() => hide()}
        />
      ),
    });
  };
}

function makeRow(scenario: Scenario, nickname: string, json: string): StudentRowData {
  const result = parseResult(json);
  return {
    nickname,
    result,
    running: Object.entries(result?.steps ?? {})
      .filter(([, record]) => record.status === "running")
      .map(([id]) => id),
    password: result?.password ?? (result?.world.passwordChanged ? null : scenario.initialPassword),
    urgent: Boolean(result?.pause || result?.stuck),
  };
}

function usePolling(refresh: () => void) {
  const ref = React.useRef(refresh);
  ref.current = refresh;
  React.useEffect(() => {
    const id = window.setInterval(() => void ref.current(), REFRESH_INTERVAL);
    return () => window.clearInterval(id);
  }, []);
}
