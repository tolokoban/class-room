import { gotoTarget } from "@/app/routes";
import { isRoutePath } from "@/app/types";
import { useServiceActivityCurrent } from "@/service/hooks/activity";
import { getActivityBaseCode } from "@/utils/activity";

/** Is the activity already the current one? And the links to its page and to the results. */
export function useActivateDialog(classroom: string, activity: string, onClose: () => void) {
  const current = useServiceActivityCurrent(classroom);

  return {
    isLoading: current.isLoading,
    // For a paged activity, the current code holds the page (`office/selection/multi/3`).
    isCurrent: getActivityBaseCode(current.data ?? "") === activity,
    open() {
      const route = `/student/[classroom]/activity/${activity}`;
      if (!isRoutePath(route)) return;

      onClose();
      gotoTarget(null, route, classroom);
    },
    results() {
      onClose();
      gotoTarget(null, "/teacher/[classroom]/results", classroom);
    },
  };
}
