import React from "react";

import { useRouteParamAsString } from "@/app/routes";
import { Notif } from "@/components/Notification";
import { API } from "@/service/calls";
import { isTemporaryAccessMode } from "@/service/temporary-access/mode";
import { State } from "@/state";
import { useLang } from "../context";
import { parseResult } from "../engine/result";
import { DayRuntime } from "../engine/runtime";
import type { Scenario } from "../engine/scenario";
import type { DayResult } from "../types";

/** Delay (in msec) between two checks that the teacher hasn't restarted the day. */
const RESTART_POLLING = 10000;

export type OfficeDayPhase = "introduction" | "day" | "report";

/**
 * Create the runtime of the day, with the result stored for this student.
 * A teacher plays without storing anything (a reload restarts the day).
 * If the teacher restarts the day of the student (the result disappears), the runtime is
 * created again, so the student goes back to the introduction.
 */
export function useOfficeDay(scenario: Scenario) {
  const user = State.user.useValue();
  const computer = State.computer.useValue();
  const classroomCode = useRouteParamAsString("classroom");
  const lang = useLang();
  const [runtime, setRuntime] = React.useState<DayRuntime | null>(null);
  const [generation, setGeneration] = React.useState(0);
  const savedOnce = React.useRef(false);
  const nickname = typeof user === "string" ? user : "";
  const restart = React.useCallback(() => setGeneration((value) => value + 1), []);
  React.useEffect(() => {
    let alive = true;
    let created: DayRuntime | null = null;
    savedOnce.current = false;
    const key = { classroomCode, activityCode: scenario.activityCode, computer, nickname };
    const save = (result: DayResult) => {
      if (!nickname) return;

      API.activity
        .resultSet({ ...key, result: JSON.stringify(result) })
        .then(() => {
          savedOnce.current = true;
        })
        .catch((error: unknown) => {
          console.error("Unable to save the office day:", error);
          Notif.error(`${error}`);
        });
    };
    const load = nickname ? API.activity.resultGet(key) : Promise.resolve(null);
    load
      .then((json) => {
        if (!alive) return;

        created = new DayRuntime(
          scenario,
          {
            classroomCode,
            nickname: nickname || "teacher",
            canAskTeacher: Boolean(nickname) && !isTemporaryAccessMode(),
          },
          parseResult(json),
          save,
        );
        savedOnce.current = Boolean(json);
        setRuntime(created);
      })
      .catch((error: unknown) => {
        console.error("Unable to load the office day:", error);
        Notif.error(`${error}`);
      });
    return () => {
      alive = false;
      created?.dispose();
    };
  }, [scenario, classroomCode, computer, nickname, generation]);
  useRestartDetection(runtime, savedOnce, restart);
  if (runtime) runtime.lang = lang;
  return { runtime, phase: usePhase(runtime) };
}

function usePhase(runtime: DayRuntime | null): OfficeDayPhase {
  React.useSyncExternalStore(
    runtime?.subscribe ?? noSubscription,
    runtime?.getVersion ?? (() => 0),
  );
  if (!runtime?.result) return "introduction";

  return runtime.result.finished ? "report" : "day";
}

function noSubscription() {
  return () => {};
}

/**
 * Check regularly that the result of the student still exists.
 * If it has been deleted (the teacher restarted the day), `onRestart()` is called.
 */
function useRestartDetection(
  runtime: DayRuntime | null,
  savedOnce: React.RefObject<boolean>,
  onRestart: () => void,
) {
  const computer = State.computer.useValue();
  React.useEffect(() => {
    if (!runtime || runtime.identity.nickname === "teacher") return;

    const id = window.setInterval(() => {
      if (!savedOnce.current) return;

      API.activity
        .resultGet({
          classroomCode: runtime.identity.classroomCode,
          activityCode: runtime.scenario.activityCode,
          computer,
          nickname: runtime.identity.nickname,
        })
        .then((json) => {
          if (json === null && savedOnce.current) onRestart();
        })
        .catch((error: unknown) => console.error("Unable to check the office day:", error));
    }, RESTART_POLLING);
    return () => window.clearInterval(id);
  }, [runtime, savedOnce, computer, onRestart]);
}
