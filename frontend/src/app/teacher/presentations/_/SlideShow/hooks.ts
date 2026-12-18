import React from "react";
import { flushSync } from "react-dom";

import { enterFullscreen, isFullscreen } from "@/utils/fullscreen";
import { useKeyboardNavigation } from "@/utils/keyboard-navigation";

/**
 * Display of the slides in fullscreen: the arrows and space change the slide, `Escape` closes.
 * If the browser refuses the fullscreen (iPhone), the slide covers the window instead,
 * and a click also closes it.
 * When it is closed, the focus goes back to the first button of the item of `refList`
 * (the list of the previews) whose index is the one of the last displayed slide.
 * @param count Number of slides.
 * @param refListOverride A ref the list already has, used instead of a new one.
 */
export function useSlideShow<List extends HTMLElement = HTMLElement>(
  count: number,
  refListOverride?: React.RefObject<List | null>,
) {
  const refOwnList = React.useRef<List | null>(null);
  const refList = refListOverride ?? refOwnList;
  const refStage = React.useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = React.useState<number | null>(null);
  const isOpen = index !== null;
  const close = () => {
    if (index === null) return;

    setIndex(null);
    // Back to the preview of the last displayed slide.
    const button = refList.current?.children[index]?.querySelector("button");
    button?.focus();
    button?.scrollIntoView({ block: "nearest" });
  };
  useKeyboardNavigation(isOpen, (delta) =>
    setIndex((current) =>
      current === null ? null : Math.max(0, Math.min(current + delta, count - 1)),
    ),
  );
  useCloseEvents(isOpen, close);

  return {
    refList,
    refStage,
    /** Index of the slide in fullscreen, or `null`. */
    index,
    /** Must be called in a click handler (see `enterFullscreen()`). */
    open: (slide: number) => {
      const stage = refStage.current;
      if (!stage) return;

      // The stage must be visible to get the focus.
      flushSync(() => setIndex(slide));
      // Otherwise, space would also click the preview.
      stage.focus();
      void enterFullscreen(stage);
    },
    handleClick: () => {
      if (!isFullscreen()) close();
    },
  };
}

/**
 * Call `onClose` when the browser leaves the fullscreen (it handles `Escape` itself),
 * or with `Escape` when there is no fullscreen.
 */
function useCloseEvents(enabled: boolean, onClose: () => void) {
  const refClose = React.useRef(onClose);
  refClose.current = onClose;
  React.useEffect(() => {
    if (!enabled) return;

    const handleChange = () => {
      if (!isFullscreen()) refClose.current();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isFullscreen()) refClose.current();
    };
    document.addEventListener("fullscreenchange", handleChange);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("fullscreenchange", handleChange);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [enabled]);
}
