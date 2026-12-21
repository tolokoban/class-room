/**
 * Styles of a whole deck of slides (the titles `#` to `#####` and the CSS of the container
 * of the slides), chosen by the user.
 * Every attribute is optional: without it, the default style of `<ViewSlide>` applies
 * (see `DEFAULT_HEADING_STYLES`, which must match `ViewSlide.module.css`).
 *
 * On top of this default style, layers add styles to the slides whose tags match their rules
 * (see `SlideStyleLayer` and `resolveSlideStyle()`).
 */

import { isBoolean, isNumber, isObject, isString } from "@tolokoban/type-guards";

import { sanitizeSlideTag } from "@/service/calls/presentation-tags";

import { sanitizePlanes, SlidePlane } from "./planes";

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

/**
 * Styles of the titles and of the page: shared by the default style of a deck and its layers.
 */
export interface HeadingsStyle {
  headings?: Partial<Record<HeadingKey, HeadingStyle>>;
  /**
   * CSS of the container of the slide (the element with the background): declarations,
   * and rules nested with `&` (`& > div { padding: 0 }`). See `sanitizePageCss()`.
   */
  page?: string;
  /**
   * CSS classes, in order: each one acts like the pragma `@class .name { css }` of a slide
   * (see `deck.ts`). Their names never start with a dot. See `SlideStyleClass`.
   */
  classes?: SlideStyleClass[];
  /**
   * `false` to not center the content of the slide vertically (the header, made of the breadcrumb
   * and the first titles, always stays at the top). `true` by default: in a layer, `undefined`
   * keeps the value of the previous styles. See `isSlideCentered()`.
   */
  centered?: boolean;
  /**
   * Planes under the content of the slide, above its background (see `SlidePlane`): the first
   * one is at the bottom. The ones of the layers are added above the ones of the default style.
   */
  backgrounds?: SlidePlane[];
  /**
   * Planes above the content of the slide (a logo, for instance): they can't be clicked. The first
   * one is at the bottom. The ones of the layers are added above the ones of the default style.
   */
  overlays?: SlidePlane[];
}

/** A CSS class of a style: its rules apply to the elements of the slide with this class. */
export interface SlideStyleClass {
  /** Name of the class, without the dot: `jaune` for `.jaune` (see `isStyleClassName()`). */
  name: string;
  /** Declarations, and rules nested with `&`, like the CSS of the page (can be empty). */
  css: string;
}

/**
 * Styles added, on top of the default ones, to the slides whose tags match `rules`.
 * The numbering of the titles is the same for all the slides: a layer never has one.
 */
export interface SlideStyleLayer extends HeadingsStyle {
  /**
   * At least one rule: `+TAG` (the slide must have this tag) or `-TAG` (it must not have it).
   * A tag appears in one rule at most. Two layers never have the same rules
   * (see `getStyleLayerKey()`).
   */
  rules: string[];
}

export interface SlideStyle extends HeadingsStyle {
  /** Applied in order, after the default style: the last ones win. */
  layers?: SlideStyleLayer[];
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

/** Maximum number of layers of a deck, and of rules of a layer (`MAX_STYLE_RULES`). */
const MAX_LAYERS = 50;
export const MAX_STYLE_RULES = 20;

/** Limits of the sizes (in `em`), to prevent absurd values. */
const MAX_FONT_SIZE = 10;
const MIN_FONT_SIZE = 0.25;
const MAX_LENGTH = 10;

const RX_COLOR = /^#[\da-f]{6}$/i;

/** Maximum length of the CSS of the page of a style, and of each of its classes. */
export const MAX_PAGE_CSS_LENGTH = 4000;

/** Maximum number of CSS classes of a style. */
export const MAX_STYLE_CLASSES = 50;

const RX_CLASS_NAME = /^-?[A-Za-z_][\w-]*$/;

/** @returns `true` if `name` is a valid name of a CSS class (without the dot): `jaune`, `box-1`… */
export function isStyleClassName(name: unknown): name is string {
  return isString(name) && name.length <= 64 && RX_CLASS_NAME.test(name);
}

/**
 * @returns A valid style made of the valid attributes of `value` (the others are dropped).
 * Use it on anything that comes from the outside: the values end up in CSS rules.
 */
export function sanitizeSlideStyle(value: unknown): SlideStyle {
  if (!isObject(value)) return {};

  const style: SlideStyle = {
    ...sanitizeHeadings(value.headings, true),
    ...sanitizePage(value.page),
    ...sanitizeClasses(value.classes),
    ...sanitizeCentered(value.centered),
    ...sanitizePlaneLists(value),
  };
  const layers = sanitizeLayers(value.layers);
  if (layers.length > 0) style.layers = layers;
  return style;
}

/**
 * @returns The valid layers (see `sanitizeSlideStyle()`): the ones without any valid rule,
 * or with the same rules as a previous one, are dropped.
 */
function sanitizeLayers(value: unknown): SlideStyleLayer[] {
  if (!Array.isArray(value)) return [];

  const layers: SlideStyleLayer[] = [];
  const keys = new Set<string>();
  for (const item of value.slice(0, MAX_LAYERS)) {
    if (!isObject(item)) continue;

    const rules = sanitizeStyleRules(item.rules);
    const key = getStyleLayerKey(rules);
    if (rules.length === 0 || keys.has(key)) continue;

    keys.add(key);
    layers.push({
      rules,
      ...sanitizeHeadings(item.headings, false),
      ...sanitizePage(item.page),
      ...sanitizeClasses(item.classes),
      ...sanitizeCentered(item.centered),
      ...sanitizePlaneLists(item),
    });
  }
  return layers;
}

/**
 * @returns The valid rules (`+TAG` or `-TAG`) of `value`, in the same order. A rule on a tag
 * that already has one is dropped.
 */
export function sanitizeStyleRules(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  const rules: string[] = [];
  const tags = new Set<string>();
  for (const rule of value) {
    const parsed = parseStyleRule(rule);
    if (!parsed || tags.has(parsed.tag)) continue;

    tags.add(parsed.tag);
    rules.push(rule as string);
  }
  return rules.slice(0, MAX_STYLE_RULES);
}

/**
 * @returns The sign and the tag of a rule of a layer, or `null` if it is not valid:
 * `+` or `-` followed by a valid tag (see `sanitizeSlideTag()`).
 */
export function parseStyleRule(rule: unknown): { sign: "+" | "-"; tag: string } | null {
  if (!isString(rule)) return null;

  const sign = rule.charAt(0);
  const tag = rule.slice(1);
  if ((sign !== "+" && sign !== "-") || tag === "" || sanitizeSlideTag(tag) !== tag) return null;

  return { sign, tag };
}

/**
 * @returns What identifies a layer among the others: its rules, sorted and joined by spaces.
 * The order of the rules does not matter: `+A -B` and `-B +A` are the same layer.
 */
export function getStyleLayerKey(rules: readonly string[]): string {
  return [...rules].sort().join(" ");
}

/**
 * @returns `true` if a slide with these tags gets the styles of a layer with these rules:
 * it has all the tags of the `+` rules, and none of the tags of the `-` rules.
 */
export function matchStyleRules(rules: readonly string[], tags: readonly string[]): boolean {
  return rules.every((rule) => {
    const parsed = parseStyleRule(rule);
    return parsed !== null && tags.includes(parsed.tag) === (parsed.sign === "+");
  });
}

/**
 * @returns The styles of the titles of a slide with these tags: the default ones of `style`,
 * overwritten, attribute by attribute, by the layers whose rules match the tags, in order.
 * It is `style` itself when no layer matches.
 */
export function resolveSlideStyle(
  style: SlideStyle | undefined,
  tags: readonly string[],
): HeadingsStyle | undefined {
  const layers = (style?.layers ?? []).filter(({ rules }) => matchStyleRules(rules, tags));
  return layers.reduce<HeadingsStyle | undefined>(mergeHeadingsStyles, style);
}

/**
 * @returns The styles of the titles of `base`, overwritten (attribute by attribute) by `over`,
 * and the CSS of the page of `base` followed by the one of `over` (the last one wins).
 */
export function mergeHeadingsStyles(
  base: HeadingsStyle | undefined,
  over: HeadingsStyle,
): HeadingsStyle {
  const headings: Partial<Record<HeadingKey, HeadingStyle>> = {};
  for (const level of HEADING_LEVELS) {
    const heading = { ...getHeadingStyle(base, level), ...getHeadingStyle(over, level) };
    if (Object.keys(heading).length > 0) headings[`h${level}`] = heading;
  }
  const result: HeadingsStyle = Object.keys(headings).length > 0 ? { headings } : {};
  // The CSS of each style is balanced (see `sanitizePageCss()`): `;` ends its last declaration.
  // It is sanitized again: while it is edited, it is not sanitized yet.
  const page = [base?.page, over.page].map(sanitizePageCss).filter(Boolean).join("\n;\n");
  if (page !== "") result.page = page;
  const classes = [...(base?.classes ?? []), ...(over.classes ?? [])];
  if (classes.length > 0) result.classes = classes;
  const centered = over.centered ?? base?.centered;
  if (centered !== undefined) result.centered = centered;
  for (const key of ["backgrounds", "overlays"] as const) {
    const planes = [...(base?.[key] ?? []), ...(over[key] ?? [])];
    if (planes.length > 0) result[key] = planes;
  }
  return result;
}

/**
 * @returns `true` if the content of the slides with this style (the result of
 * `resolveSlideStyle()`) is centered vertically: the default.
 */
export function isSlideCentered(style: HeadingsStyle | undefined): boolean {
  return style?.centered !== false;
}

/** @returns `{ backgrounds, overlays }` with the valid planes of `value`, without the empty lists. */
function sanitizePlaneLists(value: Record<string, unknown>): HeadingsStyle {
  const result: HeadingsStyle = {};
  for (const key of ["backgrounds", "overlays"] as const) {
    const planes = sanitizePlanes(value[key]);
    if (planes.length > 0) result[key] = planes;
  }
  return result;
}

/** @returns `{ centered }` if `value` is a boolean, `{}` otherwise. */
function sanitizeCentered(value: unknown): HeadingsStyle {
  return isBoolean(value) ? { centered: value } : {};
}

/** @returns `{ page }` with the sanitized CSS of `value`, or `{}` if there is none. */
function sanitizePage(value: unknown): HeadingsStyle {
  const page = sanitizePageCss(value);
  return page === "" ? {} : { page };
}

/**
 * @returns `{ classes }` with the valid classes of `value` (with a valid name, and not already
 * defined), or `{}` if there is none. A class without CSS is kept: it has just been added.
 */
function sanitizeClasses(value: unknown): HeadingsStyle {
  if (!Array.isArray(value)) return {};

  const classes: SlideStyleClass[] = [];
  for (const item of value) {
    if (!isObject(item) || !isStyleClassName(item.name)) continue;
    if (classes.some(({ name }) => name === item.name)) continue;

    classes.push({ name: item.name, css: sanitizePageCss(item.css) });
  }
  return classes.length > 0 ? { classes: classes.slice(0, MAX_STYLE_CLASSES) } : {};
}

/**
 * @returns The CSS of the page of a style, trimmed and cut to `MAX_PAGE_CSS_LENGTH`, that can't
 * escape the rule it is put in: the unbalanced `}` are dropped, and the blocks, strings and
 * comments left open are closed. `<` is escaped, to never close the element `<style>`.
 * "" if `value` is not a string.
 */
export function sanitizePageCss(value: unknown): string {
  if (!isString(value)) return "";

  const css = value.trim().slice(0, MAX_PAGE_CSS_LENGTH);
  let result = "";
  let depth = 0;
  /** The quote of the current string, `*` in a comment, or "" elsewhere. */
  let inside = "";
  for (let index = 0; index < css.length; index++) {
    const char = css.charAt(index);
    if (inside === "*") {
      if (char === "*" && css.charAt(index + 1) === "/") {
        result += "*/";
        index++;
        inside = "";
        continue;
      }
    } else if (inside !== "") {
      if (char === "\\" && index + 1 < css.length) {
        result += char + css.charAt(++index);
        continue;
      }
      if (char === inside || char === "\n") inside = "";
    } else if (char === "/" && css.charAt(index + 1) === "*") {
      result += "/*";
      index++;
      inside = "*";
      continue;
    } else if (char === '"' || char === "'") {
      inside = char;
    } else if (char === "{") {
      depth++;
    } else if (char === "}") {
      if (depth === 0) continue;
      depth--;
    }
    result += char;
  }
  if (inside === "*") result += "*/";
  else if (inside !== "") result += inside;
  return (result + "}".repeat(depth)).replace(/</g, "\\3c ");
}

/**
 * @returns `{ headings }` with the valid styles of the titles of `value`, or `{}` if there is none.
 * @param withNumbering `false` for a layer: the numbering is dropped.
 */
function sanitizeHeadings(value: unknown, withNumbering: boolean): HeadingsStyle {
  if (!isObject(value)) return {};

  const result: Partial<Record<HeadingKey, HeadingStyle>> = {};
  for (const level of HEADING_LEVELS) {
    const heading = sanitizeHeadingStyle(value[`h${level}`]);
    if (!withNumbering) delete heading.numbering;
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
export function getHeadingStyle(
  style: HeadingsStyle | undefined,
  level: HeadingLevel,
): HeadingStyle {
  return style?.headings?.[`h${level}`] ?? {};
}

/**
 * @returns The numbering of each level of title, in order (`numberings[0]` for `#`).
 * Only the default style of the deck has numberings (never its layers).
 */
export function getNumberings(style: HeadingsStyle | undefined): Numbering[] {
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
 * @returns The CSS rules of the page and the titles of the slide whose attribute
 * `data-slide-scope` is `scope`, or `undefined` if the style changes nothing.
 * The breadcrumb (the titles repeated from the previous slides) gets the same font and color.
 * Caveat: `style` must have been sanitized (see `sanitizeSlideStyle()`). For a slide with tags,
 * give the result of `resolveSlideStyle()`.
 */
export function slideStyleToCss(
  style: HeadingsStyle | undefined,
  scope: string,
): string | undefined {
  // The attribute is repeated to be more specific than the rules of `ViewSlide.module.css`.
  const root = `div[data-slide-scope=${JSON.stringify(scope)}][data-slide-scope] > div`;
  const rules: string[] = [];
  // The CSS of the page is sanitized again: while it is edited, it is not sanitized yet.
  const page = sanitizePageCss(style?.page);
  if (page !== "") {
    rules.push(`div[data-slide-scope=${JSON.stringify(scope)}][data-slide-scope] {\n${page}\n}`);
  }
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
  // Like the pragma `@class` (see `scopeStyles()` in `hooks.ts`), with the same specificity:
  // the classes of the slides, that come after, win.
  for (const { name, css } of style?.classes ?? []) {
    const content = sanitizePageCss(css);
    if (content === "" || !isStyleClassName(name)) continue;

    rules.push(`[data-slide-scope=${JSON.stringify(scope)}] .${name} {\n${content}\n}`);
  }
  const css = rules.filter((rule) => rule !== "").join("\n");
  return css === "" ? undefined : css;
}

/** `url(image:12)`, `url("image:12")` or `url('image:12')` in CSS. */
const RX_CSS_IMAGE_URL = /url\(\s*(["']?)(image:\d+)\1\s*\)/g;

/**
 * @returns `css` where the URLs `url(image:12)` of the images of a presentation (pasted
 * in the CSS of the page, see `CssEditor`) are replaced by the real ones given by `resolve`.
 * The URLs that `resolve` doesn't know (`undefined`) are left as they are.
 */
export function resolveCssImageUrls(
  css: string,
  resolve: ((url: string) => string | undefined) | undefined,
): string {
  if (!resolve) return css;

  return css.replace(RX_CSS_IMAGE_URL, (match, _quote: string, url: string) => {
    const resolved = resolve(url);
    // `<` is escaped, to never close the element `<style>`.
    return resolved === undefined
      ? match
      : `url(${JSON.stringify(resolved).replace(/</g, "\\3c ")})`;
  });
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
