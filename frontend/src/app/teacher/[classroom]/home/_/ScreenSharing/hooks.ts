import { isDemoMode } from "@/service/demo/user";
import { useServiceClassScreen } from "@/service/hooks/class";
import { getScreenControlWindowName, openInTab } from "@/service/screen-share";

/**
 * State of the screen sharing of a class room, for its home page.
 * It is hidden in demo mode: there are no real students to share with.
 */
export function useScreenSharing(classroom: string) {
  const screen = useServiceClassScreen(classroom);
  return {
    hidden: isDemoMode(),
    active: typeof screen.data === "string",
    open() {
      openInTab(
        `/teacher/${encodeURIComponent(classroom)}/screen`,
        getScreenControlWindowName(classroom),
      );
    },
  };
}
