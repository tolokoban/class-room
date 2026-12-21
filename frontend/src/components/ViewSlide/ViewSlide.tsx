import { Theme } from "@tolokoban/ui";

import { type SlideSource } from "./deck";
import { useViewSlide } from "./hooks";
import { SlideBlocks } from "./SlideBlocks";
import { SlideHeader } from "./SlideHeader";
import { SlidePlanes } from "./SlidePlanes";
import { type SlideStyle } from "./style";

import Styles from "./ViewSlide.module.css";

const $ = Theme.classNames;

export interface ViewSlideProps {
  className?: string;
  /**
   * All the slides of the deck, in order. Each one is the URL of a markdown file (a single one
   * for all the languages, or one per language), or `{ markdown }`, or `null` to skip it.
   */
  value: SlideSource[];
  /** Index (starting at 0) of the slide to display. */
  index: number;
  /**
   * Custom resolution of the URLs of the images (even in `@background`) and links.
   * Return `undefined` for the default one. The function must be stable between the renders.
   */
  resolveUrl?(this: void, url: string): string | undefined;
  /**
   * URL of a small preview of an image (`src` is the URL given by `resolveUrl`), displayed
   * until the image is loaded. Return `undefined` if it has none. Must be stable too.
   */
  resolvePreviewUrl?(this: void, src: string): string | undefined;
  /**
   * Style of the titles of the whole deck: fonts, colors, numbering… (see `style.ts`).
   * It must have been sanitized (see `sanitizeSlideStyle()`).
   */
  slideStyle?: SlideStyle;
}

/**
 * Display a markdown slide: the breadcrumb and the titles at its top are at the top of the
 * slide, and the rest is centered vertically in the remaining space (unless the style says
 * otherwise, see `HeadingsStyle.centered`). The font is shrunk if the content is too big, and the slide
 * only scrolls if it is still too big with the smallest font.
 * The titles are numbered across the deck (see `slideStyle`), the pragma `@background`
 * defines the background (above the backgrounds of the style, see `HeadingsStyle.backgrounds`,
 * and under its overlays), `@float left {` … `@}` defines a floating zone, `@{` … `@}` a box
 * and `@class` the CSS rules of the slide (see `deck.ts`).
 * The CSS variables `--slide-index`, `--tag-{TAG}-count`… are defined on the slide (see `variables.ts`).
 */
export function ViewSlide({
  className,
  value,
  index,
  resolveUrl: customResolveUrl,
  resolvePreviewUrl,
  slideStyle,
}: ViewSlideProps) {
  const { tr, slide, isError, background, scope, variables, styles, resolveUrl, centered, planes } =
    useViewSlide(value, index, customResolveUrl, slideStyle);
  return (
    <div className={$.join(className, Styles.viewSlide)}>
      <div className={Styles.slide} data-slide-scope={scope} style={variables}>
        {styles && <style>{styles}</style>}
        <SlidePlanes value={planes.backgrounds} background={background} resolveUrl={resolveUrl} />
        <div>
          {isError && <p className={Styles.error}>{tr.error}</p>}
          {slide && (
            <SlideHeader
              breadcrumb={slide.breadcrumb}
              headings={slide.headings}
              resolveUrl={resolveUrl}
            />
          )}
          {slide && (
            <div className={$.join(Styles.body, centered && Styles.centered)}>
              <SlideBlocks
                value={slide.blocks}
                resolveUrl={resolveUrl}
                resolvePreviewUrl={resolvePreviewUrl}
              />
            </div>
          )}
        </div>
        <SlidePlanes value={planes.overlays} overlay resolveUrl={resolveUrl} />
      </div>
    </div>
  );
}
