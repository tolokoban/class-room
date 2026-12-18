import React from "react";

import { enterFullscreen, exitFullscreen, isFullscreen } from "@/utils/fullscreen";

/**
 * @returns The ref of the element to display in fullscreen, the handler that toggles it
 * (to call in a click handler, see `enterFullscreen()`), and whether the page is
 * currently in fullscreen (updated when the browser enters or leaves it, even with `Escape`).
 */
export function useFullscreenToggle() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [active, setActive] = React.useState(isFullscreen);
  React.useEffect(() => {
    const handleChange = () => setActive(isFullscreen());
    document.addEventListener("fullscreenchange", handleChange);
    return () => document.removeEventListener("fullscreenchange", handleChange);
  }, []);
  return {
    ref,
    active,
    toggle: () => {
      if (isFullscreen()) void exitFullscreen();
      else if (ref.current) void enterFullscreen(ref.current);
    },
  };
}
