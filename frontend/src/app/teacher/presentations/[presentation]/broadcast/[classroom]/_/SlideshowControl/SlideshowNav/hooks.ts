import { useConfirm } from "@/components/Confirm";
import { Notif } from "@/components/Notification";
import { useServiceActivityCurrentSet } from "@/service/hooks/activity";
import { useApiErrorTranslator } from "@/service/hooks/apiError";

import { useTranslation } from "./translation";

/**
 * @returns A function that stops the broadcast, after a confirmation:
 * the class room has no current activity anymore. The polling then ends the slideshow
 * (phase `ended`).
 */
export function useBroadcastStopper(classroom: string) {
  const tr = useTranslation();
  const confirm = useConfirm();
  const currentSet = useServiceActivityCurrentSet();
  const translateError = useApiErrorTranslator();
  return async () => {
    if (!(await confirm({ title: tr.stop, content: tr.stopConfirm$(classroom) }))) return;

    try {
      await currentSet.mutate({ classroomCode: classroom, activityCode: null });
    } catch (error) {
      Notif.error(translateError(error));
    }
  };
}
