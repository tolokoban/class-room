import { IconDelete, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import { HeadingsStyle } from "@/components/ViewSlide";

import { getClassName, toClassItem } from "../../../classes";
import { ClassItem, StyleItem } from "../../../layers";
import { useClassList } from "./hooks";
import { NewClassField } from "./NewClassField";
import { useTranslation } from "./translation";

import Styles from "./ClassList.module.css";

const $ = Theme.classNames;

export interface ClassListProps {
  className?: string;
  /** Name shared by the collapsible sections of the same level: only one can be expanded. */
  name?: string;
  /** The style (default one or layer) whose classes are listed: not merged with the others. */
  value: HeadingsStyle;
  /** The item whose style is being edited, or `null` if it is in another section. */
  selected: StyleItem | null;
  onSelect(this: void, item: ClassItem): void;
  onChange(this: void, update: (style: HeadingsStyle) => HeadingsStyle): void;
}

/**
 * Collapsible section listing the CSS classes of a style (their names never start with a dot):
 * each one acts like the pragma `@class .name {` of a slide. A field at the bottom adds one.
 */
export function ClassList({
  className,
  name,
  value,
  selected,
  onSelect,
  onChange,
}: ClassListProps) {
  const tr = useTranslation();
  const list = useClassList(onSelect, onChange);
  const selectedName = getClassName(selected);
  const classes = value.classes ?? [];

  return (
    <details className={$.join(className, Styles.classList)} name={name}>
      <summary>{tr.classes}</summary>
      {classes.length === 0 && <em>{tr.empty}</em>}
      <ul>
        {classes.map((item) => (
          <li key={item.name}>
            <button
              type="button"
              aria-pressed={item.name === selectedName}
              onClick={() => onSelect(toClassItem(item.name))}
            >
              {item.name}
            </button>
            <ViewTooltip content={tr.delete}>
              <ViewFloatingButton
                size="S"
                color="error"
                icon={IconDelete}
                onClick={() => void list.remove(item.name)}
              />
            </ViewTooltip>
          </li>
        ))}
      </ul>
      <NewClassField value={value} onAdd={list.add} />
    </details>
  );
}
