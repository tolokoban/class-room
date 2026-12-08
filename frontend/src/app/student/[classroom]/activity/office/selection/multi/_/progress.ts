import AtomicState from "@tolokoban/react-state";
import { isType } from "@tolokoban/type-guards";
import React from "react";

import { ACTIVITY_CODE } from "./activity";
import { useRouteParamAsString } from "@/app/routes";
import { Notif } from "@/components/Notification";
import { useServiceActivityResultGet, useServiceActivityResultSet } from "@/service/hooks/activity";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { State } from "@/state";

interface Progress {
  /** Class room and user this progress belongs to. */
  owner: string;
  /** Ids of the exercises the user has succeeded in. */
  done: string[];
}

/**
 * Kept outside of the pages, so that going from one page to another does not lose it.
 * Caveat: it is lost when the browser page is reloaded, but the stored results
 * of a student are loaded again (see `useMultiProgress()`).
 */
const PROGRESS = new AtomicState<Progress>({ owner: "", done: [] });

/**
 * Exercises the current user has succeeded in.
 * For a student, the results are stored with entrypoint `activity/result-set`
 * as `{ [exerciseId]: true }`, and the stored results are merged at loading.
 * The results of a teacher are never stored.
 */
export function useMultiProgress() {
  const classroomCode = useRouteParamAsString("classroom");
  const user = State.user.useValue();
  const computer = State.computer.useValue();
  const nickname = typeof user === "string" ? user : null;
  const owner = `${classroomCode}/${nickname ?? ""}`;
  const progress = PROGRESS.useValue();
  const stored = useServiceActivityResultGet(
    nickname ? { classroomCode, activityCode: ACTIVITY_CODE, computer, nickname } : null,
  );
  const service = useServiceActivityResultSet();
  const translateError = useApiErrorTranslator();
  React.useEffect(() => {
    if (stored.data) setDone(owner, union(getDone(owner), parseResult(stored.data)));
  }, [stored.data, owner]);
  return {
    isLoading: stored.isLoading,
    done: progress.owner === owner ? progress.done : [],
    markDone(exerciseId: string) {
      const done = union(getDone(owner), [exerciseId]);
      setDone(owner, done);
      if (!nickname) return;

      service
        .mutate({
          classroomCode,
          activityCode: ACTIVITY_CODE,
          computer,
          nickname,
          result: JSON.stringify(Object.fromEntries(done.map((id) => [id, true]))),
        })
        .catch((error: unknown) => Notif.error(translateError(error)));
    },
  };
}

function getDone(owner: string): string[] {
  const { value } = PROGRESS;
  return value.owner === owner ? value.done : [];
}

function setDone(owner: string, done: string[]) {
  const { value } = PROGRESS;
  if (value.owner === owner && value.done.length === done.length) return;

  PROGRESS.value = { owner, done };
}

function union(a: string[], b: string[]): string[] {
  return [...new Set([...a, ...b])];
}

/**
 * @returns The ids of the exercises of a result stored by `useMultiProgress()`,
 * or an empty array if `result` is invalid.
 */
export function parseResult(result: string): string[] {
  try {
    const data: unknown = JSON.parse(result);
    if (isType(data, ["map", "boolean"])) {
      return Object.keys(data).filter((id) => data[id]);
    }
  } catch (error) {
    console.error("Invalid result:", result, error);
  }
  return [];
}
