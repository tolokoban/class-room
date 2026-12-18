import { Theme } from "@tolokoban/ui";

import { HEADING_LEVELS, HeadingLevel, SlideStyle } from "@/components/ViewSlide";

import { getHeadingPreview } from "./preview";
import { useTranslation } from "./translation";

import Styles from "./HeadingList.module.css";

const $ = Theme.classNames;

export interface HeadingListProps {
  className?: string;
  /** Styles of the whole presentation. */
  value: SlideStyle;
  /** Level of the title whose style is being edited. */
  selected: HeadingLevel;
  onSelect(this: void, level: HeadingLevel): void;
}

/** Collapsible list of the titles (`h1` to `h5`), each one with a preview of its style. */
export function HeadingList({ className, value, selected, onSelect }: HeadingListProps) {
  const tr = useTranslation();

  return (
    <nav className={$.join(className, Styles.headingList)}>
      <details open>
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
    </nav>
  );
}
