import React from "react";

/** Time (in milliseconds) before the toast closes by itself. */
const DURATION = 10000;

/**
 * Calls `onClose` once, `DURATION` ms after the mount.
 * The latest `onClose` is used, so the timer does not restart when it changes.
 */
export function useAutoClose(onClose: () => void) {
  const close = React.useRef(onClose);
  close.current = onClose;
  React.useEffect(() => {
    const timer = window.setTimeout(() => close.current(), DURATION);
    return () => window.clearTimeout(timer);
  }, []);
}
