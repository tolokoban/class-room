import { gotoTarget } from "@/app/routes";
import { isRoutePath } from "@/app/types";
import { Notif } from "@/components/Notification";
import { useSelectCurrentActivity } from "@/components/SelectCurrentActivity";
import { useServiceActivityCurrent, useServiceActivityCurrentSet } from "@/service/hooks/activity";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { getActivityBaseCode } from "@/utils/activity";

export function useActivityMenu(classroom: string, activity: string, onClose: () => void) {
  const current = useServiceActivityCurrent(classroom);
  const service = useServiceActivityCurrentSet();
  const selector = useSelectCurrentActivity();
  const translateError = useApiErrorTranslator();
  // For a paged activity, the current code holds the page (`office/selection/multi/3`).
  const isCurrent = getActivityBaseCode(current.data ?? "") === activity;
  const open = () => {
    const route = `/student/[classroom]/activity/${activity}`;
    if (!isRoutePath(route)) return;

    onClose();
    gotoTarget(null, route, classroom);
  };
  const toggle = () => {
    if (service.isPending || selector.isPending) return;

    if (!isCurrent) {
      void selector.select(classroom, activity).then((done) => {
        if (done) onClose();
      });
      return;
    }

    service
      .mutate({ classroomCode: classroom, activityCode: null })
      .then(onClose)
      .catch((error: unknown) => Notif.error(translateError(error)));
  };
  const results = () => {
    onClose();
    gotoTarget(null, "/teacher/[classroom]/results", classroom);
  };

  return {
    isCurrent,
    isLoading: current.isLoading,
    isPending: service.isPending || selector.isPending,
    open,
    results,
    toggle,
  };
}
