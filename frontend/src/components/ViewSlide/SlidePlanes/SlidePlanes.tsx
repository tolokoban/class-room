import { Theme } from "@tolokoban/ui";

import { getPlaneCss, type SlidePlane } from "../planes";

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
  /** The planes are above the content: they let the clicks go through. */
  overlay?: boolean;
  resolveUrl(this: void, url: string): string | undefined;
}

/**
 * The backgrounds or the overlays of a slide (see `HeadingsStyle.backgrounds`), on the whole
 * slide. They are `<span>`: the rules `& > div` of the CSS of the page target the content only.
 */
export function SlidePlanes({
  className,
  value,
  background,
  overlay = false,
  resolveUrl,
}: SlidePlanesProps) {
  if (value.length === 0 && !background) return null;

  return (
    <span className={$.join(className, Styles.slidePlanes, overlay && Styles.overlay)} aria-hidden>
      {value.map((plane, index) => (
        <span key={index} style={getPlaneCss(plane, resolveUrl)} />
      ))}
      {background && <span style={{ inset: 0, background }} />}
    </span>
  );
}
