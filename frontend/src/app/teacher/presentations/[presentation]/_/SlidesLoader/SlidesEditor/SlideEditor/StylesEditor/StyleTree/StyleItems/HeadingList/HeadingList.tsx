import { Theme } from "@tolokoban/ui";

import { HEADING_LEVELS, HeadingLevel, HeadingsStyle } from "@/components/ViewSlide";

import { StyleItem } from "../../../layers";
import { getHeadingPreview } from "./preview";
import { useTranslation } from "./translation";

import Styles from "./HeadingList.module.css";

const $ = Theme.classNames;

export interface HeadingListProps {
  className?: string;
  /**
   * Name shared by the collapsible sections of the same level: at most one of them
   * can be expanded at a time.
   */
  name?: string;
  /**
   * Styles of the titles, for the previews: the default ones, or the default ones
   * merged with a layer (see `mergeHeadingsStyles()`).
   */
  value: HeadingsStyle;
  /**
   * Level of the title whose style is being edited, or `null` (or another item) if it is not
   * a title of this section.
   */
  selected: StyleItem | null;
  onSelect(this: void, level: HeadingLevel): void;
}

/**
 * Collapsible section listing the titles (`h1` to `h5`), each one with a preview of its style.
 * It is expanded at first; once collapsed, it stays collapsed until the user expands it again.
 */
export function HeadingList({ className, name, value, selected, onSelect }: HeadingListProps) {
  const tr = useTranslation();

  return (
    <details className={$.join(className, Styles.headingList)} name={name} open>
      <summary>{tr.headings}</summary>
      <ul>
        {HEADING_LEVELS.map((level) => {
          const { number, style } = getHeadingPreview(value, level);
          return (
            <li key={level}>
              <button
                type="button"
                aria-pressed={level === selected}
                onClick={() => onSelect(level)}
              >
                <code>h{level}</code>
                <span>
                  <span style={style}>
                    {number && `${number} `}
                    {tr.title$(String(level))}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
