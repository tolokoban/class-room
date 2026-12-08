import React from "react";

import { goto, useRouteContext } from "@/app/routes";
import { Notif } from "@/components/Notification";
import { API } from "@/service/calls";
import { State } from "@/state";
import { getActivityStartCode, getStudentActivityPath } from "@/utils/activity";

import { useTranslation } from "./translation";

const POLLING_INTERVAL = 2000;

/** In this page, the student is only sent to the activity if the teacher changes it. */
const FILES_PATH_SUFFIX = "/files";

export function useActivityWatcher(classroom: string) {
  const tr = useTranslation();
  const user = State.user.useValue();
  const computer = State.computer.useValue();
  const isStudent = typeof user === "string";
  const context = useRouteContext();
  // The interval callback must always see the current page.
  const currentPath = React.useRef(context?.path);
  currentPath.current = context?.path;
  // Last activity seen, to know if the teacher has changed it.
  const lastCode = React.useRef<string | null>(null);
  React.useEffect(() => {
    if (!isStudent || !classroom) return;

    const check = async () => {
      const seated = await API.room.check({ classroomCode: classroom, computer });
      if (!seated) {
        Notif.warn(tr.kicked);
        State.user.value = null;
        goto("/");
        return;
      }

      const code = await API.activity.current({ classroomCode: classroom });
      const changed = lastCode.current !== null && lastCode.current !== (code ?? "");
      lastCode.current = code ?? "";
      if (!code) return;
      // The student reads the files of the class room: do not interrupt them for the same activity.
      if (currentPath.current?.endsWith(FILES_PATH_SUFFIX) && !changed) return;

      // A paged activity without page (like in temporary-access mode) starts at page 1.
      const path = getStudentActivityPath(classroom, getActivityStartCode(code));
      if (!path || currentPath.current === path) return;

      globalThis.location.hash = `#${path}`;
    };
    const id = globalThis.setInterval(() => {
      // Network errors are ignored: we will try again at the next tick.
      check().catch(() => {});
    }, POLLING_INTERVAL);
    return () => globalThis.clearInterval(id);
  }, [isStudent, classroom, computer, tr]);
}
