import { Theme } from "@tolokoban/ui";

import { SlideSource, SlideStyle, ViewSlide } from "@/components/ViewSlide";

import { ActivityCard } from "./ActivityCard";
import { resolveImagePreviewUrl, usePreviewScale } from "./hooks";

import Styles from "./SlidePreview.module.css";

const $ = Theme.classNames;

export interface SlidePreviewProps {
  className?: string;
  /** All the slides of the presentation (see `useDeck()`). */
  deck: SlideSource[];
  /** Index of the slide to display. */
  index: number;
  /** Code of the activity if this slide is an activity, `null` if it is a markdown slide. */
  activity: string | null;
  /** See `ViewSlide`. */
  resolveUrl?(this: void, url: string): string | undefined;
  /** Styles of the whole presentation (see `ViewSlide`). */
  slideStyle?: SlideStyle;
}

/**
 * Thumbnail (16/9, as wide as its parent) of a slide of a presentation.
 * The slide is rendered at the size of a screen, then scaled down: it looks exactly like
 * the real one. It is not interactive.
 */
export function SlidePreview({
  className,
  deck,
  index,
  activity,
  resolveUrl,
  slideStyle,
}: SlidePreviewProps) {
  const { ref, scale } = usePreviewScale();

  return (
    <div ref={ref} className={$.join(className, Styles.slidePreview)} inert>
      {activity === null ? (
        <div style={{ transform: `scale(${scale})` }}>
          <ViewSlide
            value={deck}
            index={index}
            resolveUrl={resolveUrl}
            resolvePreviewUrl={resolveImagePreviewUrl}
            slideStyle={slideStyle}
          />
        </div>
      ) : (
        <ActivityCard code={activity} />
      )}
    </div>
  );
}
