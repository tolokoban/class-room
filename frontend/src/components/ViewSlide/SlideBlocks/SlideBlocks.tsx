import { Theme } from "@tolokoban/ui";

import { type SlideBlock } from "../deck";
import { Md } from "@/components/Md";

import Styles from "./SlideBlocks.module.css";

const $ = Theme.classNames;

export interface SlideBlocksProps {
  className?: string;
  value: SlideBlock[];
  /** Resolution of the relative URLs of the content (images, links). */
  resolveUrl(this: void, url: string): string | undefined;
}

/**
 * Display the blocks of a slide: a floating block (pragma `@float`) floats on the left
 * or the right of the content that follows it, and the top-level elements of a grid block
 * (pragma `@columns`) are the cells of a CSS grid.
 */
export function SlideBlocks({ className, value, resolveUrl }: SlideBlocksProps) {
  return (
    <section className={$.join(className, Styles.slideBlocks)}>
      {value.map(({ markdown, float, columns }, index) =>
        float || columns ? (
          <div
            key={index}
            data-float={float}
            data-columns={columns ? "" : undefined}
            style={columns ? { gridTemplateColumns: columns } : undefined}
          >
            <Md value={markdown} resolveUrl={resolveUrl} />
          </div>
        ) : (
          <Md key={index} value={markdown} resolveUrl={resolveUrl} />
        ),
      )}
    </section>
  );
}
