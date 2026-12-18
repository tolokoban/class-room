import React from "react";
import { flushSync } from "react-dom";

import { useDeck } from "@/components/SlidePreview";
import { PresentationSlide } from "@/service/calls/presentation";
import { enterFullscreen, isFullscreen } from "@/utils/fullscreen";
import { useKeyboardNavigation } from "@/utils/keyboard-navigation";

/**
 * Display of the slides in fullscreen: the arrows and space change the slide, `Escape` closes.
 * If the browser refuses the fullscreen (iPhone), the slide covers the window instead,
 * and a click also closes it.
 * Only the enabled slides are shown: the show is made of them only, as if the disabled
 * ones did not exist (they do not count in the numbers of the titles, for instance).
 * When it is closed, the focus goes back to the first button of the item of `refList`
 * (the list of the previews, one item per slide) of the last displayed slide.
 * @param slides All the slides, the disabled ones included.
 * @param refListOverride A ref the list already has, used instead of a new one.
 */
export function useSlideShow<List extends HTMLElement = HTMLElement>(
  slides: PresentationSlide[],
  refListOverride?: React.RefObject<List | null>,
) {
  /** Index in `slides` of each slide of the show. */
  const positions = React.useMemo(
    () => slides.flatMap(({ enabled }, position) => (enabled ? [position] : [])),
    [slides],
  );
  const played = React.useMemo(
    () => positions.map((position) => slides[position]),
    [slides, positions],
  );
  const count = played.length;
  const deck = useDeck(played);
  const refOwnList = React.useRef<List | null>(null);
  const refList = refListOverride ?? refOwnList;
  const refStage = React.useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = React.useState<number | null>(null);
  const isOpen = index !== null;
  const close = () => {
    if (index === null) return;

    setIndex(null);
    // Back to the preview of the last displayed slide.
    const button = refList.current?.children[positions[index]]?.querySelector("button");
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
    /** The enabled slides, for `<SlideShow>`. */
    deck,
    /** Index in `deck` of the slide in fullscreen, or `null`. */
    index: index === null || index >= count ? null : index,
    /** Code of the activity of the slide in fullscreen, `null` for a markdown slide. */
    activity: index === null ? null : (played[index]?.activity ?? null),
    /**
     * Show the slide at this index of `slides`. Nothing happens if it is disabled.
     * Must be called in a click handler (see `enterFullscreen()`).
     */
    open: (position: number) => {
      const stage = refStage.current;
      const slide = positions.indexOf(position);
      if (!stage || slide < 0) return;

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
