import { Theme } from "@tolokoban/ui";
import React from "react";

import { type SlideBlock as SlideBlockValue } from "../deck";
import { SlideBlock } from "./SlideBlock";

import Styles from "./SlideBlocks.module.css";

const $ = Theme.classNames;

export interface SlideBlocksProps {
  className?: string;
  value: SlideBlockValue[];
  /** Resolution of the relative URLs of the content (images, links). */
  resolveUrl(this: void, url: string): string | undefined;
  /** URL of the preview of an image, displayed until it is loaded (see `<Md>`). */
  resolvePreviewUrl?(this: void, src: string): string | undefined;
}

/**
 * Display the blocks of a slide: a floating block (pragma `@float`) floats on the left
 * or the right of the content that follows it, the top-level elements of a grid block
 * (pragma `@columns`) are the cells of a CSS grid, and a box (pragma `@{`) is a `<div>`.
 * Memoized: rendering the markdown is slow, and the editor displays many slides at once.
 */
export const SlideBlocks = React.memo(function SlideBlocks({
  className,
  value,
  resolveUrl,
  resolvePreviewUrl,
}: SlideBlocksProps) {
  return (
    <section className={$.join(className, Styles.slideBlocks)}>
      {value.map((block, index) => (
        <SlideBlock
          key={index}
          value={block}
          resolveUrl={resolveUrl}
          resolvePreviewUrl={resolvePreviewUrl}
        />
      ))}
    </section>
  );
});
