import React from "react";

import type { DayRuntime } from "../../engine/runtime";
import { isFullscreen, isFullscreenSupported } from "@/utils/fullscreen";

/**
 * The effects of the fake OS: the clock of the runtime (one tick per second),
 * the watch of the fullscreen mode, and the keyboard shortcuts to lock the session.
 */
export function useDesktopEffects(runtime: DayRuntime) {
  React.useEffect(() => {
    const id = window.setInterval(() => runtime.tick(), 1000);
    return () => window.clearInterval(id);
  }, [runtime]);
  React.useEffect(() => {
    runtime.fullscreenSupported = isFullscreenSupported();
    const update = () => runtime.setFullscreen(isFullscreen());
    update();
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, [runtime]);
  React.useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (isLockShortcut(event)) {
        event.preventDefault();
        runtime.lock();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [runtime]);
}

/**
 * The shortcuts of the real OSes: Win+L, Ctrl+Cmd+Q, Ctrl+Alt+L.
 * Caveat: the real OS often catches them first (and locks the real computer):
 * the lock button of the fake OS is the reliable way.
 */
function isLockShortcut(event: KeyboardEvent): boolean {
  // `key` can be missing, despite its type: Chrome sends `keydown` events without it
  // when it autofills a field (like the password of the lock screen).
  if (typeof event.key !== "string") return false;

  const key = event.key.toLowerCase();
  if (key === "l" && event.metaKey && !event.ctrlKey && !event.altKey) return true;
  if (key === "q" && event.metaKey && event.ctrlKey) return true;
  return key === "l" && event.ctrlKey && event.altKey;
}
