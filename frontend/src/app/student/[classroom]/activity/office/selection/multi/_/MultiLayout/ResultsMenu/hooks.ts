import { useLangValue } from "@tolokoban/react-state";
import React from "react";

import { EXERCISES } from "../../../exercises";
import { PAGES } from "../../../pages";
import { ACTIVITY_CODE } from "../../activity";
import { parseResult } from "../../progress";
import { useTranslation } from "./translation";
import { Notif } from "@/components/Notification";
import { useServiceActivityClear, useServiceActivityResultAll } from "@/service/hooks/activity";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { useServiceRoomStudents } from "@/service/hooks/room";
import { MultiLang } from "@/utils/multilang";

/** Delay (in msec) between two reloads of the results and of the seated students. */
const REFRESH_INTERVAL = 2000;

/**
 * Number of students who succeeded in each exercise of the page `page`
 * (numbered from 1 in this page).
 * Only the students currently seated in the class room are counted.
 */
export function useResultsMenu(classroom: string, page: number) {
  const tr = useTranslation();
  const lang = useLangValue();
  const results = useServiceActivityResultAll(classroom, ACTIVITY_CODE);
  const students = useServiceRoomStudents(classroom);
  usePolling(() => {
    void results.refresh();
    void students.refresh();
  });
  const seated = students.data ?? [];
  const done = seated.map((nickname) => parseResult(results.data?.[nickname] ?? "{}"));
  const current = PAGES[page - 1];
  const exercises = (current?.kind === "exercises" ? current.exercises : []).map((id, index) => ({
    id,
    number: index + 1,
    title: MultiLang.get(EXERCISES[id].title, lang),
    count: done.filter((ids) => ids.includes(id)).length,
  }));
  return {
    tr,
    exercises,
    seated: seated.length,
    reset: useReset(classroom, () => void results.refresh()),
  };
}

/**
 * State and handlers of the button "Réinitialiser": `ask()` opens the confirmation,
 * and `confirm()` deletes the results of all the students for this activity (all the pages).
 * Caveat: a student whose page is still open keeps their progress in memory,
 * so it will be stored again at their next success.
 */
function useReset(classroom: string, onDone: () => void) {
  const [asking, setAsking] = React.useState(false);
  const service = useServiceActivityClear();
  const translateError = useApiErrorTranslator();
  return {
    asking,
    isPending: service.isPending,
    ask: () => setAsking(true),
    cancel: () => setAsking(false),
    confirm: () => {
      setAsking(false);
      service
        .mutate({ classroomCode: classroom, activityCode: ACTIVITY_CODE })
        .then(onDone)
        .catch((error: unknown) => Notif.error(translateError(error)));
    },
  };
}

/** Call `refresh` every `REFRESH_INTERVAL` msec. */
function usePolling(refresh: () => void) {
  const ref = React.useRef(refresh);
  ref.current = refresh;
  React.useEffect(() => {
    const id = globalThis.setInterval(() => ref.current(), REFRESH_INTERVAL);
    return () => globalThis.clearInterval(id);
  }, []);
}
