import { Theme } from "@tolokoban/ui";

import { useTranslation } from "./translation";

import Styles from "./PageItem.module.css";

const $ = Theme.classNames;

export interface PageItemProps {
  className?: string;
  /** The CSS of the page of this style is being edited. */
  selected: boolean;
  onSelect(this: void): void;
}

/**
 * Item "Page" of a style, below its titles: it looks like the summary of `HeadingList`,
 * with a bullet instead of the triangle, and selects the CSS of the container of the slide.
 */
export function PageItem({ className, selected, onSelect }: PageItemProps) {
  const tr = useTranslation();

  return (
    <div
      className={$.join(className, Styles.pageItem)}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;

        event.preventDefault();
        onSelect();
      }}
    >
      {tr.page}
    </div>
  );
}
