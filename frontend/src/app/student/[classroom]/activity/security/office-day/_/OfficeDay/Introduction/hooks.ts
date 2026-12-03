import { useRuntime } from "../../context";
import { enterFullscreen, isFullscreenSupported } from "../../os/fullscreen";
import type { OsKind } from "../../types";

/**
 * @returns The handler of the choice of the OS: fullscreen (it must happen in the click
 * handler, browsers refuse it otherwise), then the start of the day.
 */
export function useStartHandler() {
  const runtime = useRuntime();
  return async (os: OsKind) => {
    runtime.fullscreenSupported = isFullscreenSupported();
    await enterFullscreen();
    runtime.start(os);
  };
}
