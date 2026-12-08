import { Theme } from "@tolokoban/ui";

import { type SlideSource } from "./deck";
import { useViewSlide } from "./hooks";
import { SlideBlocks } from "./SlideBlocks";

import Styles from "./ViewSlide.module.css";

const $ = Theme.classNames;

export interface ViewSlideProps {
  className?: string;
  /**
   * URLs of the markdown files of all the slides of the deck, in order.
   * Each one can be a single URL for all the languages, or one URL per language.
   */
  value: SlideSource[];
  /** Index (starting at 0) of the slide to display. */
  index: number;
}

/**
 * Display a markdown slide: the font is shrunk if the content is too big, and the slide
 * only scrolls if it is still too big with the smallest font.
 * The titles `#` and `##` are numbered across the deck, the pragma `@background`
 * defines the background, `@float left {` … `@}` defines a floating zone, `@{` … `@}` a box
 * and `@class` the CSS rules of the slide (see `deck.ts`).
 */
export function ViewSlide({ className, value, index }: ViewSlideProps) {
  const { tr, slide, isError, background, scope, styles, resolveUrl, refContent } = useViewSlide(
    value,
    index,
  );
  return (
    <div
      className={$.join(className, Styles.viewSlide)}
      style={{ background }}
      data-slide-scope={scope}
    >
      {styles && <style>{styles}</style>}
      <div ref={refContent}>
        {isError && <p className={Styles.error}>{tr.error}</p>}
        {slide && slide.breadcrumb.length > 0 && (
          <nav>
            {slide.breadcrumb.map(({ level, label }) => (
              <div key={label} data-level={level}>
                {label}
              </div>
            ))}
          </nav>
        )}
        {slide && <SlideBlocks value={slide.blocks} resolveUrl={resolveUrl} />}
      </div>
    </div>
  );
}
