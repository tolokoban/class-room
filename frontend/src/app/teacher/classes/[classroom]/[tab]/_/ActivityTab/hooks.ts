import { Notif } from "@/components/Notification";
import { useServiceActivityCurrent, useServiceActivityCurrentSet } from "@/service/hooks/activity";
import { useApiErrorTranslator } from "@/service/hooks/apiError";

/** Lets the teacher remove the current activity of a class room. */
export function useActivityTab(classroom: string) {
  const current = useServiceActivityCurrent(classroom);
  const service = useServiceActivityCurrentSet();
  const translateError = useApiErrorTranslator();

  return {
    hasActivity: Boolean(current.data),
    isPending: service.isPending,
    clear() {
      if (service.isPending) return;

      service
        .mutate({ classroomCode: classroom, activityCode: null })
        .catch((error: unknown) => Notif.error(translateError(error)));
    },
  };
}
