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

/** Previews of all the slides of a presentation, in a grid. A click displays one in fullscreen. */
export function SlidesPreview({ className, presentationId }: SlidesPreviewProps) {
  const tr = useTranslation();
  const { isLoading, error, data } = useServicePresentationSlides(presentationId);
  const slides = data?.slides ?? NO_SLIDES;
  const deck = useDeck(slides);
  const show = useSlideShow<HTMLOListElement>(slides.length);
  const resolveUrl = useOwnImageUrlResolver();
  if (isLoading) return <ViewSpinner />;
  if (error) return <p>{error.message}</p>;
  if (slides.length === 0) return <p>{tr.empty}</p>;

  return (
    <>
      <ol ref={show.refList} className={$.join(className, Styles.slidesPreview)}>
        {slides.map(({ activity }, index) => (
          // The slides have no identifier, and this list is never edited.
          // oxlint-disable-next-line react/no-array-index-key
          <li key={index}>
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
              onClick={() => show.open(index)}
            />
          </li>
        ))}
      </ol>
      <SlideShow
        ref={show.refStage}
        deck={deck}
        index={show.index}
        activity={show.index === null ? null : slides[show.index].activity}
        slideStyle={data?.style}
        onClick={show.handleClick}
      />
    </>
  );
}
