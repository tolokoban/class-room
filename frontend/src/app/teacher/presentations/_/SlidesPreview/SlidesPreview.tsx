import { Theme, ViewSpinner } from "@tolokoban/ui";

import { SlidePreview, useDeck, useOwnImageUrlResolver } from "@/components/SlidePreview";
import { PresentationSlide } from "@/service/calls/presentation";
import { useServicePresentationSlides } from "@/service/hooks/presentation";

import { SlideShow, useSlideShow } from "../SlideShow";
import { useTranslation } from "./translation";

import Styles from "./SlidesPreview.module.css";

const $ = Theme.classNames;

const NO_SLIDES: PresentationSlide[] = [];

export interface SlidesPreviewProps {
  className?: string;
  presentationId: number;
}

/**
 * Previews of all the slides of a presentation, in a grid. A click displays one in fullscreen.
 * The disabled slides are grayed out, and are not part of the fullscreen show.
 */
export function SlidesPreview({ className, presentationId }: SlidesPreviewProps) {
  const tr = useTranslation();
  const { isLoading, error, data } = useServicePresentationSlides(presentationId);
  const slides = data?.slides ?? NO_SLIDES;
  const deck = useDeck(slides);
  const show = useSlideShow<HTMLOListElement>(slides);
  const resolveUrl = useOwnImageUrlResolver();
  if (isLoading) return <ViewSpinner />;
  if (error) return <p>{error.message}</p>;
  if (slides.length === 0) return <p>{tr.empty}</p>;

  return (
    <>
      <ol ref={show.refList} className={$.join(className, Styles.slidesPreview)}>
        {slides.map(({ activity, enabled }, index) => (
          // The slides have no identifier, and this list is never edited.
          // oxlint-disable-next-line react/no-array-index-key
          <li key={index} className={$.join(!enabled && Styles.disabled)}>
            <SlidePreview
              deck={deck}
              index={index}
              activity={activity}
              resolveUrl={resolveUrl}
              slideStyle={data?.style}
            />
            {/* The preview is not interactive: this button covers it. */}
            <button
              type="button"
              aria-label={tr.fullscreen$(String(index + 1))}
              disabled={!enabled}
              onClick={() => show.open(index)}
            />
          </li>
        ))}
      </ol>
      <SlideShow
        ref={show.refStage}
        deck={show.deck}
        index={show.index}
        activity={show.activity}
        slideStyle={data?.style}
        onClick={show.handleClick}
      />
    </>
  );
}
