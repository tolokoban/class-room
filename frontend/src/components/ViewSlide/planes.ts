/**
 * Planes of a style: elements laid over the whole slide, under its content (the backgrounds)
 * or above it (the overlays, like a logo on every slide). See `HeadingsStyle.backgrounds`.
 */

import { isBoolean, isNumber, isObject, isString } from "@tolokoban/type-guards";

import { sanitizePageCss } from "./style";

/** How an image fills its plane. */
export const PLANE_MODES = ["cover", "contain", "stretch"] as const;

export type PlaneMode = (typeof PLANE_MODES)[number];

/** Units of the position and the size of a plane: they only depend on the size of the slide. */
export const PLANE_UNITS = ["%", "cqw", "cqh", "cqmin", "cqmax"] as const;

export type PlaneUnit = (typeof PLANE_UNITS)[number];

/** The attributes of the position and the size of a plane. */
export const PLANE_BOX_KEYS = ["left", "top", "right", "bottom", "width", "height"] as const;

export type PlaneBoxKey = (typeof PLANE_BOX_KEYS)[number];

/**
 * The size (`width` or `height`) of a markdown plane that fits its content
 * (see `isPlaneAutoSizeAllowed()`).
 */
export const PLANE_AUTO = "auto";

/** @returns `true` if the attribute `key` of a plane filled with `fill` can be `auto`. */
export function isPlaneAutoSizeAllowed(fill: string, key: PlaneBoxKey): boolean {
  return isPlaneMarkdown(fill) && (key === "width" || key === "height");
}

/** The fill of a plane whose content is markdown (see `SlidePlane.markdown`). */
export const PLANE_MARKDOWN = "markdown";

/** An element with an absolute position, filled with a color, an image or markdown. */
export interface SlidePlane extends Partial<Record<PlaneBoxKey, string>> {
  /**
   * A color (`#rrggbb`), an image of the presentation (`image:12`, see `isPlaneImage()`),
   * or `markdown` (see `isPlaneMarkdown()`).
   */
  fill: string;
  /** For an image: `cover` by default. */
  mode?: PlaneMode;
  /** From 0 to 1: 1 by default. */
  opacity?: number;
  /** For markdown: the content of the plane. */
  markdown?: string;
  /**
   * For markdown: CSS of the element of the plane, declarations and rules nested with `&`
   * (see `sanitizePageCss()` and `getPlanesStyles()`).
   */
  css?: string;
  /**
   * For markdown: `true` if the plane receives the clicks (its links can be used, even in an
   * overlay). `false` by default: the clicks go through it.
   */
  clickable?: boolean;
}

/** Maximum number of backgrounds, and of overlays, of a style. */
export const MAX_PLANES = 20;

/** Maximum number of characters of the markdown of a plane. */
export const MAX_PLANE_MARKDOWN_LENGTH = 4000;

/** Limit of the absolute value of a length. */
const MAX_LENGTH = 1000;

const RX_COLOR = /^#[\da-f]{6}$/i;
const RX_IMAGE = /^image:\d+$/;
const RX_LENGTH = /^(-?\d+(?:\.\d+)?)(%|cqw|cqh|cqmin|cqmax)$/;

/** @returns `true` if the fill of a plane is an image (`image:12`), `false` for a color. */
export function isPlaneImage(fill: string): boolean {
  return RX_IMAGE.test(fill);
}

/** @returns `true` if the content of a plane is markdown (see `SlidePlane.markdown`). */
export function isPlaneMarkdown(fill: string): boolean {
  return fill === PLANE_MARKDOWN;
}

/** @returns `true` if one of `planes` receives the clicks (see `SlidePlane.clickable`). */
export function hasClickablePlane(planes: SlidePlane[]): boolean {
  return planes.some((plane) => isPlaneMarkdown(plane.fill) && plane.clickable === true);
}

/** @returns `true` if `value` is a valid fill: `#rrggbb`, `image:12` or `markdown`. */
export function isPlaneFill(value: unknown): value is string {
  return (
    isString(value) && (RX_COLOR.test(value) || RX_IMAGE.test(value) || isPlaneMarkdown(value))
  );
}

/** @returns The number and the unit of a length of a plane, or `null` if it is not valid. */
export function parsePlaneLength(value: unknown): { value: number; unit: PlaneUnit } | null {
  if (!isString(value)) return null;

  const match = RX_LENGTH.exec(value);
  if (!match) return null;

  const number = Number(match[1]);
  if (!Number.isFinite(number) || Math.abs(number) > MAX_LENGTH) return null;

  return { value: number, unit: match[2] as PlaneUnit };
}

/** @returns The length `12.5cqw` (`-0` is written `0`). */
export function formatPlaneLength(value: number, unit: PlaneUnit): string {
  return `${value === 0 ? 0 : value}${unit}`;
}

/**
 * @returns The valid planes of `value` (see `sanitizeSlideStyle()`): the ones without a valid
 * fill are dropped, and so are the invalid attributes of the others.
 */
export function sanitizePlanes(value: unknown): SlidePlane[] {
  if (!Array.isArray(value)) return [];

  const planes: SlidePlane[] = [];
  for (const item of value) {
    if (!isObject(item) || !isPlaneFill(item.fill)) continue;

    const plane: SlidePlane = { fill: item.fill };
    const { mode, opacity } = item;
    if (isString(mode) && (PLANE_MODES as readonly string[]).includes(mode)) {
      plane.mode = mode as PlaneMode;
    }
    if (isNumber(opacity) && opacity >= 0 && opacity <= 1) plane.opacity = opacity;
    if (isPlaneMarkdown(item.fill)) sanitizeMarkdownPlane(plane, item);
    for (const key of PLANE_BOX_KEYS) {
      const length = item[key];
      const isAuto = length === PLANE_AUTO && isPlaneAutoSizeAllowed(item.fill, key);
      if (isAuto || parsePlaneLength(length)) plane[key] = length as string;
    }
    planes.push(plane);
  }
  return planes.slice(0, MAX_PLANES);
}

/** Copies into `plane` the valid markdown and CSS of `item` (see `sanitizePlanes()`). */
function sanitizeMarkdownPlane(plane: SlidePlane, item: Record<string, unknown>) {
  const { markdown } = item;
  if (isString(markdown) && markdown !== "") {
    plane.markdown = markdown.slice(0, MAX_PLANE_MARKDOWN_LENGTH);
  }
  const css = sanitizePageCss(item.css);
  if (css !== "") plane.css = css;
  if (isBoolean(item.clickable) && item.clickable) plane.clickable = true;
}

/** Sizes of the images, according to the mode. */
const BACKGROUND_SIZES: Record<PlaneMode, string> = {
  cover: "cover",
  contain: "contain",
  stretch: "100% 100%",
};

/**
 * @returns The CSS properties (camelCase, for React) of a plane, whose element has an absolute
 * position. On each axis, the missing attributes are `0` (start and end) and `100%` (size):
 * - without size, the plane goes from its start to its end;
 * - with a size, it is placed from its start, or from its end if only the end is given.
 *   A size `auto` (markdown only) fits the content.
 * @param resolveUrl Gives the real URL of an image (`image:12`).
 */
export function getPlaneCss(
  plane: SlidePlane,
  resolveUrl: (url: string) => string | undefined,
): Record<string, string> {
  const css: Record<string, string> = {
    ...getAxisCss(plane.left, plane.right, plane.width, ["left", "right", "width"]),
    ...getAxisCss(plane.top, plane.bottom, plane.height, ["top", "bottom", "height"]),
  };
  if (plane.opacity !== undefined && plane.opacity !== 1) css.opacity = String(plane.opacity);
  // The look of markdown comes from its own CSS (see `getPlanesStyles()`).
  if (isPlaneMarkdown(plane.fill)) {
    css.pointerEvents = plane.clickable ? "auto" : "none";
    return css;
  }
  if (!isPlaneImage(plane.fill)) {
    css.background = plane.fill;
    return css;
  }

  const url = resolveUrl(plane.fill) ?? plane.fill;
  css.backgroundImage = `url(${JSON.stringify(url)})`;
  css.backgroundSize = BACKGROUND_SIZES[plane.mode ?? "cover"];
  css.backgroundPosition = "center";
  css.backgroundRepeat = "no-repeat";
  return css;
}

/**
 * @returns The CSS rules of the planes with markdown (see `SlidePlane.css`), or `undefined` if
 * there is none. The element of the plane at index `i` is `${selector} > [data-plane="i"]`.
 * Caveat: `selector` must be specific enough to win over the module CSS of `SlidePlanes`.
 */
export function getPlanesStyles(planes: SlidePlane[], selector: string): string | undefined {
  const rules: string[] = [];
  planes.forEach((plane, index) => {
    if (!isPlaneMarkdown(plane.fill)) return;

    // Sanitized again: while it is edited, it is not sanitized yet.
    const css = sanitizePageCss(plane.css);
    if (css !== "") rules.push(`${selector} > [data-plane="${index}"] {\n${css}\n}`);
  });
  return rules.length > 0 ? rules.join("\n") : undefined;
}

/** @returns The CSS of the position and the size of a plane on one axis (see `getPlaneCss()`). */
function getAxisCss(
  start: string | undefined,
  end: string | undefined,
  size: string | undefined,
  [startKey, endKey, sizeKey]: [string, string, string],
): Record<string, string> {
  if (size === undefined) return { [startKey]: start ?? "0", [endKey]: end ?? "0" };
  if (start === undefined && end !== undefined) return { [endKey]: end, [sizeKey]: size };

  return { [startKey]: start ?? "0", [sizeKey]: size };
}
