import { HeadingsStyle } from "@/components/ViewSlide";

/** The CSS of the page of `style`, and the functions that change it. */
export function usePageEditor(
  style: HeadingsStyle,
  onChange: (update: (style: HeadingsStyle) => HeadingsStyle) => void,
) {
  const css = style.page ?? "";

  return {
    css,
    set: (page: string) => onChange((current) => setPage(current, page)),
    /** `false` if there is no CSS to remove. */
    canReset: css !== "",
    reset: () => onChange((current) => setPage(current, "")),
  };
}

/** @returns `style` with this CSS of the page, or without the attribute `page` if it is blank. */
function setPage(style: HeadingsStyle, page: string): HeadingsStyle {
  const { page: _previous, ...rest } = style;
  return page.trim() === "" ? rest : { ...rest, page };
}
