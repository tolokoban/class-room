import React from "react";

import { SlideContent } from "@/components/ViewSlide";
import { makePresentationUrlResolver, PresentationSlide } from "@/service/calls/presentation";

/** Width (in pixels) at which the slides are rendered. Keep in sync with the CSS. */
const STAGE_WIDTH = 1280;

/** @returns The ref of the preview, and the scale to apply to the slide to fit in its width. */
export function usePreviewScale() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = React.useState(0);
  React.useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const update = () => setScale(element.clientWidth / STAGE_WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, scale };
}

/**
 * @returns The attribute `value` of `<ViewSlide>` for the slides of a presentation.
 * It only changes with `slides`.
 */
export function useDeck(slides: PresentationSlide[]): Array<SlideContent | null> {
  return React.useMemo(
    () => slides.map(({ markdown }) => (markdown === null ? null : { markdown })),
    [slides],
  );
}

/** Resolution of the images of the presentations of the current teacher, for `<ViewSlide>`. */
export const resolveOwnImageUrl = makePresentationUrlResolver();
