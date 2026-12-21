import { Theme } from "@tolokoban/ui";

import { type SlideBlock as SlideBlockValue } from "../../deck";
import { TEMPLATE_ERROR_COMPONENTS, TEMPLATE_ERROR_PLUGINS } from "../../TemplateError";
import { Md } from "@/components/Md";

import Styles from "./SlideBlock.module.css";

const $ = Theme.classNames;

export interface SlideBlockProps {
  className?: string;
  value: SlideBlockValue;
  /** Resolution of the relative URLs of the content (images, links). */
  resolveUrl(this: void, url: string): string | undefined;
  /** URL of the preview of an image, displayed until it is loaded (see `<Md>`). */
  resolvePreviewUrl?(this: void, src: string): string | undefined;
}

/**
 * Display one block of a slide, and its children if it is a container: a floating zone
 * (pragma `@float`), a grid zone (pragma `@columns`) or a box (pragma `@{`).
 */
export function SlideBlock({ className, value, resolveUrl, resolvePreviewUrl }: SlideBlockProps) {
  if (!("children" in value)) {
    return (
      <Md
        className={$.join(className, Styles.markdown)}
        value={value.markdown}
        remarkPlugins={TEMPLATE_ERROR_PLUGINS}
        components={TEMPLATE_ERROR_COMPONENTS}
        resolveUrl={resolveUrl}
        resolvePreviewUrl={resolvePreviewUrl}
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
        <SlideBlock
          key={index}
          value={child}
          resolveUrl={resolveUrl}
          resolvePreviewUrl={resolvePreviewUrl}
        />
      ))}
    </div>
  );
}
