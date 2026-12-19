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

/** @returns An example of a numbering: `1, 2, 3` or `i, ii, iii`… ("" for `none`). */
export function formatNumberingExample(numbering: Numbering): string {
  if (numbering === "none") return "";

  return [1, 2, 3].map((count) => formatCounter(count, numbering)).join(", ");
}
