import { Theme } from "@tolokoban/ui";

import {
  ActivityCard,
  resolveImagePreviewUrl,
  useOwnImageUrlResolver,
} from "@/components/SlidePreview";
import { SlideSource, SlideStyle, ViewSlide } from "@/components/ViewSlide";

import Styles from "./SlideShow.module.css";

const $ = Theme.classNames;

export interface SlideShowProps {
  className?: string;
  /** The element to display in fullscreen. It is always rendered, but hidden without `index`. */
  ref: React.Ref<HTMLDivElement>;
  deck: SlideSource[];
  /** Index of the slide to display, or `null`. */
  index: number | null;
  /** Code of the activity if this slide is an activity, `null` if it is a markdown slide. */
  activity: string | null;
  /** Styles of the whole presentation (see `ViewSlide`). */
  slideStyle?: SlideStyle;
  onClick(this: void): void;
}

/** A slide that covers the whole screen. Only the card of the activities is displayed. */
export function SlideShow({
  className,
  ref,
  deck,
  index,
  activity,
  slideStyle,
  onClick,
}: SlideShowProps) {
  const resolveUrl = useOwnImageUrlResolver();
  return (
    // The keyboard is handled by `useSlideShow()`.
    <div
      ref={ref}
      className={$.join(className, Styles.slideShow, index !== null && Styles.open)}
      tabIndex={-1}
      onClick={onClick}
    >
      {index !== null &&
        (activity === null ? (
          <ViewSlide
            value={deck}
            index={index}
            resolveUrl={resolveUrl}
            resolvePreviewUrl={resolveImagePreviewUrl}
            slideStyle={slideStyle}
          />
        ) : (
          <ActivityCard className={Styles.activity} code={activity} />
        ))}
    </div>
  );
}
