import { useRuntime } from "../../context";
import { useTranslation } from "../../translation";
import { exitFullscreen } from "@/utils/fullscreen";

/**
 * @returns The handler of "Shut down": it only works at the end of the day,
 * then the fullscreen mode ends (the report is displayed).
 */
export function useShutdownHandler(onClose: () => void) {
  const runtime = useRuntime();
  const tr = useTranslation();
  return () => {
    onClose();
    if (runtime.shutdown()) {
      void exitFullscreen();
    } else {
      runtime.notifySystem(tr.shutdownTooEarlyTitle, tr.shutdownTooEarly);
    }
  };
}
