import {
  DEFAULT_HEADING_STYLES,
  DefaultHeadingStyle,
  getHeadingStyle,
  HeadingKey,
  HeadingLevel,
  HeadingsStyle,
  HeadingStyle,
} from "@/components/ViewSlide";

import { SetHeadingAttribute } from "./types";

/**
 * Style of the title `level`, and the functions that change it.
 * @param base The default style of the presentation when `style` is a layer: its values are
 * the default ones of the layer.
 */
export function useHeadingEditor(
  level: HeadingLevel,
  style: HeadingsStyle,
  onChange: (update: (style: HeadingsStyle) => HeadingsStyle) => void,
  base?: HeadingsStyle,
) {
  const value = getHeadingStyle(style, level);
  const set: SetHeadingAttribute = (key, attribute) =>
    onChange((current) =>
      setHeadingStyle(current, level, { ...getHeadingStyle(current, level), [key]: attribute }),
    );

  return {
    value,
    defaults: getDefaults(level, base),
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
export function setHeadingStyle<T extends HeadingsStyle>(
  style: T,
  level: HeadingLevel,
  heading: HeadingStyle,
): T {
  const cleaned = Object.fromEntries(
    Object.entries(heading).filter(([, value]) => value !== undefined),
  ) as HeadingStyle;
  const key: HeadingKey = `h${level}`;
  const headings = { ...style.headings };
  if (Object.keys(cleaned).length > 0) headings[key] = cleaned;
  else delete headings[key];
  const { headings: _previous, ...rest } = style;
  return (Object.keys(headings).length > 0 ? { ...rest, headings } : rest) as T;
}

/**
 * @returns The values of the attributes of the title `level` that are not defined: the ones of
 * `base` (the default style of the presentation, for a layer), or else the built-in ones.
 */
function getDefaults(level: HeadingLevel, base: HeadingsStyle | undefined): DefaultHeadingStyle {
  return { ...DEFAULT_HEADING_STYLES[level], ...getHeadingStyle(base, level) };
}
