/**
 * Styles of a whole deck of slides (for now, the titles `#` to `#####`), chosen by the user.
 * Every attribute is optional: without it, the default style of `<ViewSlide>` applies
 * (see `DEFAULT_HEADING_STYLES`, which must match `ViewSlide.module.css`).
 */

import { isBoolean, isNumber, isObject, isString } from "@tolokoban/type-guards";

export const HEADING_LEVELS = [1, 2, 3, 4, 5] as const;

/** Level of a title: 1 for `#`, 2 for `##`… */
export type HeadingLevel = (typeof HEADING_LEVELS)[number];

/** Key of a title in `SlideStyle.headings`. */
export type HeadingKey = `h${HeadingLevel}`;

/** CSS `font-family` of each font that can be chosen. */
export const FONT_FAMILIES = {
  dosis: '"dosis", sans-serif',
  sans: "Arial, Helvetica, sans-serif",
  verdana: "Verdana, Geneva, sans-serif",
  trebuchet: '"Trebuchet MS", sans-serif',
  serif: '"Times New Roman", Times, serif',
  georgia: "Georgia, serif",
  mono: '"Courier New", Courier, monospace',
  comic: '"Comic Sans MS", "Comic Sans", cursive',
} as const;

export type FontFamily = keyof typeof FONT_FAMILIES;

/** Ways to number the titles. */
export const NUMBERINGS = [
  "none",
  "decimal",
  "lower-alpha",
  "upper-alpha",
  "lower-roman",
  "upper-roman",
] as const;

export type Numbering = (typeof NUMBERINGS)[number];

export interface HeadingStyle {
  fontFamily?: FontFamily;
  /** In `em`: relative to the size of the text of the slide. */
  fontSize?: number;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  /** Color of the text: `#rrggbb`. */
  color?: string;
  /** Color of the background: `#rrggbb`. */
  background?: string;
  /** Top and bottom padding, in `em` (relative to the size of the title). */
  paddingBlock?: number;
  /** Left and right padding, in `em` (relative to the size of the title). */
  paddingInline?: number;
  /** In `em` (relative to the size of the title). */
  marginTop?: number;
  /** In `em` (relative to the size of the title). */
  marginBottom?: number;
  numbering?: Numbering;
}

export interface SlideStyle {
  headings?: Partial<Record<HeadingKey, HeadingStyle>>;
}

/** The attributes of a title that have a default value. */
export type DefaultHeadingStyle = Required<
  Omit<HeadingStyle, "fontFamily" | "color" | "background">
>;

/** Default style of each title: keep in sync with `ViewSlide.module.css`. */
export const DEFAULT_HEADING_STYLES: Record<HeadingLevel, DefaultHeadingStyle> = {
  1: makeDefault(2.2, 0.25, 0.25, "decimal"),
  2: makeDefault(1.6, 0.25, 0.25, "decimal"),
  3: makeDefault(1.2, 0.5, 0.25, "none"),
  4: makeDefault(1, 0.5, 0.25, "none"),
  5: makeDefault(0.9, 0.5, 0.25, "none"),
};

/** @returns The default style of a title: bold, without padding, numbered or not. */
function makeDefault(
  fontSize: number,
  marginTop: number,
  marginBottom: number,
  numbering: Numbering,
): DefaultHeadingStyle {
  return {
    fontSize,
    bold: true,
    italic: false,
    underline: false,
    strikethrough: false,
    paddingBlock: 0,
    paddingInline: 0,
    marginTop,
    marginBottom,
    numbering,
  };
}

/** Limits of the sizes (in `em`), to prevent absurd values. */
const MAX_FONT_SIZE = 10;
const MIN_FONT_SIZE = 0.25;
const MAX_LENGTH = 10;

const RX_COLOR = /^#[\da-f]{6}$/i;

/**
 * @returns A valid style made of the valid attributes of `value` (the others are dropped).
 * Use it on anything that comes from the outside: the values end up in CSS rules.
 */
export function sanitizeSlideStyle(value: unknown): SlideStyle {
  const headings = isObject(value) ? value.headings : undefined;
  if (!isObject(headings)) return {};

  const result: Partial<Record<HeadingKey, HeadingStyle>> = {};
  for (const level of HEADING_LEVELS) {
    const heading = sanitizeHeadingStyle(headings[`h${level}`]);
    if (Object.keys(heading).length > 0) result[`h${level}`] = heading;
  }
  return Object.keys(result).length > 0 ? { headings: result } : {};
}

/** @returns The valid attributes of the style of a title (see `sanitizeSlideStyle()`). */
function sanitizeHeadingStyle(value: unknown): HeadingStyle {
  if (!isObject(value)) return {};

  const style: HeadingStyle = {};
  const { fontFamily, fontSize, numbering, color, background } = value;
  if (isString(fontFamily) && fontFamily in FONT_FAMILIES) {
    style.fontFamily = fontFamily as FontFamily;
  }
  if (isNumber(fontSize) && fontSize >= MIN_FONT_SIZE && fontSize <= MAX_FONT_SIZE) {
    style.fontSize = fontSize;
  }
  for (const key of ["bold", "italic", "underline", "strikethrough"] as const) {
    const flag = value[key];
    if (isBoolean(flag)) style[key] = flag;
  }
  if (isString(color) && RX_COLOR.test(color)) style.color = color;
  if (isString(background) && RX_COLOR.test(background)) style.background = background;
  for (const key of ["paddingBlock", "paddingInline", "marginTop", "marginBottom"] as const) {
    const length = value[key];
    if (isNumber(length) && length >= 0 && length <= MAX_LENGTH) style[key] = length;
  }
  if (isString(numbering) && (NUMBERINGS as readonly string[]).includes(numbering)) {
    style.numbering = numbering as Numbering;
  }
  return style;
}

/** @returns The style of a title, or an empty object if it has none. */
export function getHeadingStyle(style: SlideStyle | undefined, level: HeadingLevel): HeadingStyle {
  return style?.headings?.[`h${level}`] ?? {};
}

/** @returns The numbering of each level of title, in order (`numberings[0]` for `#`). */
export function getNumberings(style: SlideStyle | undefined): Numbering[] {
  return HEADING_LEVELS.map(
    (level) => getHeadingStyle(style, level).numbering ?? DEFAULT_HEADING_STYLES[level].numbering,
  );
}

/**
 * @returns The CSS properties of a title, in camelCase (for the attribute `style` of React).
 * Only the attributes defined in `style` are present: the others keep the default CSS.
 * @param withDefaults Use the default values for the missing attributes (to preview a title
 * outside of a slide).
 */
export function getHeadingCss(
  style: HeadingStyle,
  level: HeadingLevel,
  withDefaults = false,
): Record<string, string> {
  const merged: HeadingStyle = withDefaults
    ? { ...DEFAULT_HEADING_STYLES[level], ...style }
    : style;
  const css: Record<string, string> = {};
  if (merged.fontFamily) css.fontFamily = FONT_FAMILIES[merged.fontFamily];
  if (merged.fontSize !== undefined) css.fontSize = `${merged.fontSize}em`;
  if (merged.bold !== undefined) css.fontWeight = merged.bold ? "bold" : "normal";
  if (merged.italic !== undefined) css.fontStyle = merged.italic ? "italic" : "normal";
  if (merged.underline !== undefined || merged.strikethrough !== undefined) {
    const lines = [merged.underline && "underline", merged.strikethrough && "line-through"];
    css.textDecorationLine = lines.filter(Boolean).join(" ") || "none";
  }
  if (merged.color) css.color = merged.color;
  if (merged.background) css.backgroundColor = merged.background;
  for (const key of ["paddingBlock", "paddingInline", "marginTop", "marginBottom"] as const) {
    const length = merged[key];
    if (length !== undefined) css[key] = `${length}em`;
  }
  return css;
}

/**
 * @returns The CSS rules of the titles of the slide whose attribute `data-slide-scope`
 * is `scope`, or `undefined` if the style changes nothing.
 * The breadcrumb (the titles repeated from the previous slides) gets the same font and color.
 * Caveat: `style` must have been sanitized (see `sanitizeSlideStyle()`).
 */
export function slideStyleToCss(style: SlideStyle | undefined, scope: string): string | undefined {
  // The attribute is repeated to be more specific than the rules of `ViewSlide.module.css`.
  const root = `div[data-slide-scope=${JSON.stringify(scope)}][data-slide-scope] > div`;
  const rules: string[] = [];
  for (const level of HEADING_LEVELS) {
    const heading = getHeadingStyle(style, level);
    rules.push(makeRule(`${root} h${level}`, getHeadingCss(heading, level)));
    if (level <= 2) {
      const { fontFamily, color } = getHeadingCss(
        { fontFamily: heading.fontFamily, color: heading.color },
        level,
      );
      rules.push(
        makeRule(`${root} > header > nav > div[data-level="${level}"]`, { fontFamily, color }),
      );
    }
  }
  const css = rules.filter((rule) => rule !== "").join("\n");
  return css === "" ? undefined : css;
}

/** @returns A CSS rule, or "" if it has no declaration. */
function makeRule(selector: string, properties: Record<string, string | undefined>): string {
  const declarations = Object.entries(properties)
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => `${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}: ${value};`);
  return declarations.length === 0 ? "" : `${selector} { ${declarations.join(" ")} }`;
}

/**
 * @param counts The current counter of each level (`counts[0]` for `#`).
 * @param level Level of the title to number.
 * @param numberings See `getNumberings()`.
 * @returns The number of the title, like `1.`, `1.2` or `II.b`, or "" if this level is not
 * numbered. The levels above it that are not numbered, or not started yet, are skipped.
 */
export function formatTitleNumber(
  counts: readonly number[],
  level: HeadingLevel,
  numberings: readonly Numbering[],
): string {
  if (numberings[level - 1] === "none") return "";

  const parts: string[] = [];
  for (let index = 0; index < level; index++) {
    const isOwn = index === level - 1;
    if (numberings[index] !== "none" && (isOwn || counts[index] > 0)) {
      parts.push(formatCounter(counts[index], numberings[index]));
    }
  }
  return parts.length === 1 ? `${parts[0]}.` : parts.join(".");
}

/** @returns `count` in the given numbering (`3` → `c`, `III`…). */
export function formatCounter(count: number, numbering: Numbering): string {
  switch (numbering) {
    case "lower-alpha":
      return toAlpha(count).toLowerCase();
    case "upper-alpha":
      return toAlpha(count);
    case "lower-roman":
      return toRoman(count).toLowerCase();
    case "upper-roman":
      return toRoman(count);
    case "none":
      return "";
    default:
      return String(count);
  }
}

/** @returns `A` for 1, `Z` for 26, `AA` for 27… (decimal if `count` < 1). */
function toAlpha(count: number): string {
  if (count < 1) return String(count);

  let text = "";
  let rest = count;
  while (rest > 0) {
    rest--;
    text = String.fromCharCode(65 + (rest % 26)) + text;
    rest = Math.floor(rest / 26);
  }
  return text;
}

const ROMAN_DIGITS: Array<[number, string]> = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

/** @returns `count` in roman numerals (decimal outside of 1…3999). */
function toRoman(count: number): string {
  if (count < 1 || count > 3999) return String(count);

  let text = "";
  let rest = count;
  for (const [value, digits] of ROMAN_DIGITS) {
    while (rest >= value) {
      text += digits;
      rest -= value;
    }
  }
  return text;
}
