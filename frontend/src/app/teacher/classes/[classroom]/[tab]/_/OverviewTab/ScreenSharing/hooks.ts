import { Notif } from "@/components/Notification";
import { isDemoMode } from "@/service/demo/user";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { useServiceClassScreen, useServiceClassScreenStop } from "@/service/hooks/class";
import { getScreenControlWindowName, openInTab, requestScreenStop } from "@/service/screen-share";

/**
 * State of the screen sharing of a class room, for its overview.
 * It is hidden in demo mode: there are no real students to share with.
 */
export function useScreenSharing(classroom: string) {
  const screen = useServiceClassScreen(classroom);
  const stopping = useServiceClassScreenStop();
  const translateError = useApiErrorTranslator();

  return {
    hidden: isDemoMode(),
    isLoading: screen.data === undefined,
    active: typeof screen.data === "string",
    isStopping: stopping.isPending,
    /** Open the control tab, where the teacher chooses the screen to share. */
    open() {
      openInTab(
        `/teacher/${encodeURIComponent(classroom)}/screen`,
        getScreenControlWindowName(classroom),
      );
    },
    /**
     * The control tab owns the stream, so it is asked to stop it. The backend is also told
     * from here, in case this tab does not exist anymore (after a crash, for instance).
     */
    stop() {
      requestScreenStop(classroom);
      stopping.mutate(classroom).catch((error: unknown) => Notif.error(translateError(error)));
    },
  };
}
