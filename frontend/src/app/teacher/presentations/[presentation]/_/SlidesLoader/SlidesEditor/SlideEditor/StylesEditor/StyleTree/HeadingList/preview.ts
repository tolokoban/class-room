import {
  formatTitleNumber,
  getHeadingCss,
  getHeadingStyle,
  getNumberings,
  HeadingLevel,
  HeadingsStyle,
} from "@/components/ViewSlide";

/** The counters of the titles in the previews: each title is the first of its level. */
const PREVIEW_COUNTS = [1, 1, 1, 1, 1];

/**
 * @returns What is needed to preview a title outside of a slide: its CSS (with the default
 * values, but without the margins, which would only shift the preview), and the number of
 * the first title of this level ("" if it is not numbered).
 */
export function getHeadingPreview(
  style: HeadingsStyle,
  level: HeadingLevel,
): { number: string; style: React.CSSProperties } {
  const {
    marginTop: _top,
    marginBottom: _bottom,
    ...css
  } = getHeadingCss(getHeadingStyle(style, level), level, true);
  return {
    number: formatTitleNumber(PREVIEW_COUNTS, level, getNumberings(style)),
    style: css,
  };
}
