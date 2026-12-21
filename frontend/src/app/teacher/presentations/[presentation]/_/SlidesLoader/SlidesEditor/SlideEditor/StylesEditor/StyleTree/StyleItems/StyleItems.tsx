import { HeadingsStyle } from "@/components/ViewSlide";

import { StyleItem } from "../../layers";
import { ClassList } from "./ClassList";
import { HeadingList } from "./HeadingList";
import { useTranslation } from "./translation";
import { TreeItem } from "./TreeItem";

export interface StyleItemsProps {
  /** Name shared by the collapsible lists of this style (see `HeadingList`). */
  name: string;
  /** The styles of the slides of this style, for the previews of the titles. */
  preview: HeadingsStyle;
  /** The style itself (default one or layer), for its classes. */
  value: HeadingsStyle;
  /** The item whose style is being edited, or `null` if it is in another section. */
  selected: StyleItem | null;
  onSelect(this: void, item: StyleItem): void;
  /** Changes this style (its classes). */
  onChange(this: void, update: (style: HeadingsStyle) => HeadingsStyle): void;
}

/**
 * The items of a style, in the tree: its backgrounds, its titles, its page, its classes and its
 * overlays.
 */
export function StyleItems({
  name,
  preview,
  value,
  selected,
  onSelect,
  onChange,
}: StyleItemsProps) {
  const tr = useTranslation();
  const item = (key: "backgrounds" | "page" | "overlays") => (
    <TreeItem selected={selected === key} onSelect={() => onSelect(key)}>
      {tr[key]}
    </TreeItem>
  );

  return (
    <>
      {item("backgrounds")}
      <HeadingList name={name} value={preview} selected={selected} onSelect={onSelect} />
      {item("page")}
      <ClassList
        name={name}
        value={value}
        selected={selected}
        onSelect={onSelect}
        onChange={onChange}
      />
      {item("overlays")}
    </>
  );
}
