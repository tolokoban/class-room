import React from "react";

import { SlideContent } from "@/components/ViewSlide";
import {
  getPresentationImageVersionsRevision,
  getPresentationPreviewUrl,
  makePresentationUrlResolver,
  PresentationSlide,
  subscribePresentationImageVersions,
} from "@/service/calls/presentation";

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
 * It only changes with `slides`. The disabled slides have no effect on the numbers of the titles
 * (nor the background…) of the next ones (see `SlideContent.disabled`), like in the slideshows,
 * where they are skipped. The tags of the slides choose the layers of styles applied to them.
 * The activities are `{ markdown: null }`: they are not displayed, but they count in the
 * variables of the slides (`--slide-index`…, see `getSlideVariables()`).
 */
export function useDeck(slides: PresentationSlide[]): SlideContent[] {
  return React.useMemo(
    () =>
      slides.map(({ markdown, enabled, tags }) =>
        enabled ? { markdown, tags } : { markdown, tags, disabled: true },
      ),
    [slides],
  );
}

/**
 * Resolution of the images of the presentations of the current teacher, for `<ViewSlide>`.
 * A new function is returned when an image is replaced (its URL changes), so that
 * the slides are displayed again.
 */
export function useOwnImageUrlResolver() {
  const revision = React.useSyncExternalStore(
    subscribePresentationImageVersions,
    getPresentationImageVersionsRevision,
  );
  // oxlint-disable-next-line react-hooks/exhaustive-deps
  return React.useMemo(() => makePresentationUrlResolver(), [revision]);
}

/** Previews of the images resolved by `useOwnImageUrlResolver()`, for `<ViewSlide>`. */
export const resolveImagePreviewUrl = getPresentationPreviewUrl;
