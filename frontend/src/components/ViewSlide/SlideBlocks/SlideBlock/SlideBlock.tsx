import { Theme } from "@tolokoban/ui";

import { type SlideBlock as SlideBlockValue } from "../../deck";
import { Md } from "@/components/Md";

import Styles from "./SlideBlock.module.css";

const $ = Theme.classNames;

export interface SlideBlockProps {
  className?: string;
  value: SlideBlockValue;
  /** Resolution of the relative URLs of the content (images, links). */
  resolveUrl(this: void, url: string): string | undefined;
}

/**
 * Display one block of a slide, and its children if it is a container: a floating zone
 * (pragma `@float`), a grid zone (pragma `@columns`) or a box (pragma `@{`).
 */
export function SlideBlock({ className, value, resolveUrl }: SlideBlockProps) {
  if (!("children" in value)) {
    return (
      <Md
        className={$.join(className, Styles.markdown)}
        value={value.markdown}
        resolveUrl={resolveUrl}
      />
    );
  }

  const { float, columns, classes, children } = value;
  return (
    <div
      className={$.join(
        className,
        float && Styles.float,
        columns && Styles.columns,
        classes && Styles.box,
        ...(classes ?? []),
      )}
      data-float={float}
      style={columns ? { gridTemplateColumns: columns } : undefined}
    >
      {children.map((child, index) => (
        <SlideBlock key={index} value={child} resolveUrl={resolveUrl} />
      ))}
    </div>
  );
}
