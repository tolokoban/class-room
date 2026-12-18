import {
  DEFAULT_HEADING_STYLES,
  getHeadingStyle,
  HeadingKey,
  HeadingLevel,
  HeadingStyle,
  SlideStyle,
} from "@/components/ViewSlide";

import { SetHeadingAttribute } from "./types";

/** Style of the title `level`, and the functions that change it. */
export function useHeadingEditor(
  level: HeadingLevel,
  style: SlideStyle,
  onChange: (update: (style: SlideStyle) => SlideStyle) => void,
) {
  const value = getHeadingStyle(style, level);
  const set: SetHeadingAttribute = (key, attribute) =>
    onChange((current) =>
      setHeadingStyle(current, level, { ...getHeadingStyle(current, level), [key]: attribute }),
    );

  return {
    value,
    defaults: DEFAULT_HEADING_STYLES[level],
    set,
    /** `false` if the title already has the default style. */
    canReset: Object.keys(value).length > 0,
    /** Restore the default style of the title. */
    reset: () => onChange((current) => setHeadingStyle(current, level, {})),
  };
}

/**
 * @returns `style` where the title `level` has the style `heading`. The attributes that are
 * `undefined` are removed, and so is a title without any attribute: the styles stay as small
 * as possible.
 */
export function setHeadingStyle(
  style: SlideStyle,
  level: HeadingLevel,
  heading: HeadingStyle,
): SlideStyle {
  const cleaned = Object.fromEntries(
    Object.entries(heading).filter(([, value]) => value !== undefined),
  ) as HeadingStyle;
  const key: HeadingKey = `h${level}`;
  const headings = { ...style.headings };
  if (Object.keys(cleaned).length > 0) headings[key] = cleaned;
  else delete headings[key];
  return Object.keys(headings).length > 0 ? { ...style, headings } : {};
}
