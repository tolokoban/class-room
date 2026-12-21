import { Theme } from "@tolokoban/ui";
import React from "react";

import { Md } from "@/components/Md";

import {
  getPlaneCss,
  getPlanesStyles,
  hasClickablePlane,
  isPlaneMarkdown,
  type SlidePlane,
} from "../planes";
import { resolveCssImageUrls } from "../style";
import { TEMPLATE_ERROR_COMPONENTS, TEMPLATE_ERROR_PLUGINS } from "../TemplateError";

import Styles from "./SlidePlanes.module.css";

const $ = Theme.classNames;

export interface SlidePlanesProps {
  className?: string;
  /** The first plane is at the bottom. */
  value: SlidePlane[];
  /**
   * The background of the slide (`@background`), as a CSS `background`: it is above the planes.
   */
  background?: string;
  /**
   * The planes are above the content: they let the clicks go through, but the markdown planes
   * that are `clickable`.
   */
  overlay?: boolean;
  resolveUrl(this: void, url: string): string | undefined;
}

/**
 * The backgrounds or the overlays of a slide (see `HeadingsStyle.backgrounds`), on the whole
 * slide. They are `<span>`: the rules `& > div` of the CSS of the page target the content only.
 * A plane with markdown displays it, with its own CSS (see `SlidePlane.css`). It is hidden from
 * the screen readers, unless a plane can be clicked.
 */
export function SlidePlanes({
  className,
  value,
  background,
  overlay = false,
  resolveUrl,
}: SlidePlanesProps) {
  const scope = React.useId();
  if (value.length === 0 && !background) return null;

  const quoted = JSON.stringify(scope);
  // The attribute is repeated to be more specific than the rules of `SlidePlanes.module.css`.
  const styles = getPlanesStyles(value, `span[data-planes=${quoted}][data-planes]`);
  return (
    <span
      className={$.join(className, Styles.slidePlanes, overlay && Styles.overlay)}
      data-planes={scope}
      aria-hidden={!hasClickablePlane(value)}
    >
      {styles && <style>{resolveCssImageUrls(styles, resolveUrl)}</style>}
      {value.map((plane, index) => (
        <span key={index} data-plane={index} style={getPlaneCss(plane, resolveUrl)}>
          {isPlaneMarkdown(plane.fill) && (
            <Md
              value={plane.markdown ?? ""}
              remarkPlugins={TEMPLATE_ERROR_PLUGINS}
              components={TEMPLATE_ERROR_COMPONENTS}
              resolveUrl={resolveUrl}
            />
          )}
        </span>
      ))}
      {background && <span style={{ inset: 0, background }} />}
    </span>
  );
}
