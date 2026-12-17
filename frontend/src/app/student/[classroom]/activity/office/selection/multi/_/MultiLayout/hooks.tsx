import React from "react";

import { PAGES } from "../../pages";
import { ACTIVITY_CODE } from "../activity";
import { ResultsMenu } from "./ResultsMenu";
import { useTranslation } from "./translation";
import { goto, useRouteParamAsString } from "@/app/routes";
import { useModalDialog } from "@/components/ModalDialog";
import { useServiceActivityCurrent, useServiceActivityCurrentSet } from "@/service/hooks/activity";
import { isTemporaryAccessMode } from "@/service/temporary-access";
import { prepareWorkshop } from "@/service/temporary-access/workshop";
import { isTeacher, State } from "@/state";
import { getActivityBaseCode } from "@/utils/activity";
import { enterFullscreen, exitFullscreen, isFullscreen } from "@/utils/fullscreen";
import { useKeyboardNavigation } from "@/utils/keyboard-navigation";

export function useMultiLayout(page: number) {
  const tr = useTranslation();
  const ref = React.useRef<HTMLDivElement | null>(null);
  const user = State.user.useValue();
  const teacher = isTeacher(user);
  const goToPage = usePageNavigation();
  // Only the pages of exercises have results.
  const results = useResultsMenu(teacher && PAGES[page - 1]?.kind === "exercises", page);
  const canNavigate = teacher || isTemporaryAccessMode();
  const goToPageInRange = (target: number) => {
    if (target < 1 || target > PAGES.length || target === page) return;

    goToPage(target);
  };
  useKeyboardNavigation(canNavigate, (delta) => goToPageInRange(page + delta));
  return {
    tr,
    ref,
    /** Only the teacher can see the results, and only on a page of exercises. */
    showResults: results.show,
    /** Must be rendered inside the layout, to be visible in fullscreen mode. */
    resultsDialog: results.element,
    canNavigate,
    goToPage: goToPageInRange,
    toggleFullscreen: () => {
      if (isFullscreen()) void exitFullscreen();
      else if (ref.current) void enterFullscreen(ref.current);
    },
  };
}

/**
 * @returns A function to display another page of the activity.
 * - A teacher also makes it the page of the students, but only if this activity
 *   is the current one of the class room.
 * - In temporary-access mode, the page is stored as the current activity of the fake
 *   class room, otherwise `ActivityWatcher` would send the visitor back to the previous page.
 */
function usePageNavigation() {
  const classroom = useRouteParamAsString("classroom");
  const current = useServiceActivityCurrent(classroom);
  const service = useServiceActivityCurrentSet();
  return (target: number) => {
    const show = () =>
      goto("/student/[classroom]/activity/office/selection/multi/[page]", classroom, target);
    const activityCode = `${ACTIVITY_CODE}/${target}`;
    if (isTemporaryAccessMode()) {
      void prepareWorkshop(activityCode).then(show);
      return;
    }

    show();
    if (getActivityBaseCode(current.data ?? "") !== ACTIVITY_CODE) return;

    service.mutate({ classroomCode: classroom, activityCode }).catch((error: unknown) => {
      console.error("Unable to change the page of the students:", error);
    });
  };
}

/**
 * @returns A function to open the results of the page `page` (`undefined` if `enabled` is false),
 * and the element of their dialog.
 */
function useResultsMenu(enabled: boolean, page: number) {
  const dialog = useModalDialog();
  const classroom = useRouteParamAsString("classroom");
  return {
    show: enabled
      ? () => dialog.show(<ResultsMenu classroom={classroom} page={page} onClose={dialog.hide} />)
      : undefined,
    element: dialog.element,
  };
}
