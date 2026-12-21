import { Theme } from "@tolokoban/ui";

import Styles from "./TreeItem.module.css";

const $ = Theme.classNames;

export interface TreeItemProps {
  className?: string;
  /** The style of this item is being edited. */
  selected: boolean;
  onSelect(this: void): void;
  /** Caption of the item. */
  children: React.ReactNode;
}

/**
 * Item of a style that is not a list ("Page", "Arrière-plan"…): it looks like the summary
 * of `HeadingList`, with a bullet instead of the triangle.
 */
export function TreeItem({ className, selected, onSelect, children }: TreeItemProps) {
  return (
    <div
      className={$.join(className, Styles.treeItem)}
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
      {children}
    </div>
  );
}
