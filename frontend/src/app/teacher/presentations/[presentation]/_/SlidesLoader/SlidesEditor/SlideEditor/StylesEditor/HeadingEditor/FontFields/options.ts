import { FontFamily, formatCounter, Numbering } from "@/components/ViewSlide";

/** Names of the fonts: proper nouns, the same in every language. */
export const FONT_NAMES: Record<FontFamily, string> = {
  dosis: "Dosis",
  sans: "Arial",
  verdana: "Verdana",
  trebuchet: "Trebuchet MS",
  serif: "Times New Roman",
  georgia: "Georgia",
  mono: "Courier New",
  comic: "Comic Sans MS",
};

/** Sizes of the titles that can be chosen, in `em` (relative to the text of the slide). */
export const FONT_SIZES = [0.8, 1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.5, 3, 3.5, 4];

/**
 * @returns The sizes to put in the list: `FONT_SIZES`, and `current` if it is not in it
 * (it can only be set by another version of the application).
 */
export function getFontSizes(current: number | undefined): number[] {
  if (current === undefined || FONT_SIZES.includes(current)) return FONT_SIZES;

  return [...FONT_SIZES, current].sort((a, b) => a - b);
}

/** @returns A size in `em` as a percentage of the text of the slide: `1.5` → `150 %`. */
export function formatFontSize(size: number): string {
  return `${Math.round(size * 100)} %`;
}

/** @returns An example of a numbering: `1, 2, 3` or `i, ii, iii`… ("" for `none`). */
export function formatNumberingExample(numbering: Numbering): string {
  if (numbering === "none") return "";

  return [1, 2, 3].map((count) => formatCounter(count, numbering)).join(", ");
}
