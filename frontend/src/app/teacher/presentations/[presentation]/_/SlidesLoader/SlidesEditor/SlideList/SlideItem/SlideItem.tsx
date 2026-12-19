import { Theme } from "@tolokoban/ui";

import { SlidePreview, useOwnImageUrlResolver } from "@/components/SlidePreview";
import { SlideSource, SlideStyle } from "@/components/ViewSlide";

import { SelectionMode } from "../../slides";
import { getSelectionMode, useSlideItem } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./SlideItem.module.css";

const $ = Theme.classNames;

export interface SlideItemProps {
  className?: string;
  deck: SlideSource[];
  index: number;
  /** Code of the activity, or `null` for a markdown slide. */
  activity: string | null;
  /** Styles of the whole presentation. */
  slideStyle: SlideStyle;
  /** A disabled slide is grayed out. */
  enabled: boolean;
  /** Displayed above the preview. */
  tags: string[];
  /** The slide that is edited. It is also selected. */
  active: boolean;
  selected: boolean;
  /** This slide is being moved. */
  dragged: boolean;
  /** Display a line where the dragged slide will be dropped. */
  drop?: "before" | "after";
  /** @param mode Depends on the keys `Ctrl` and `Shift`. */
  onSelect(this: void, mode: SelectionMode): void;
  onPointerDown(this: void, event: React.PointerEvent): void;
  onContextMenu(this: void, event: React.MouseEvent): void;
}

/** Preview of a slide, with its number and its tags above it, and a context menu. */
export function SlideItem({
  className,
  deck,
  index,
  activity,
  slideStyle,
  enabled,
  tags,
  active,
  selected,
  dragged,
  drop,
  onSelect,
  onPointerDown,
  onContextMenu,
}: SlideItemProps) {
  const tr = useTranslation();
  const ref = useSlideItem(active);
  const resolveUrl = useOwnImageUrlResolver();
  const label = tr.slide$(String(index + 1));

  return (
    <li
      ref={ref}
      className={$.join(
        className,
        Styles.slideItem,
        selected && Styles.selected,
        active && Styles.active,
        !enabled && Styles.disabled,
        dragged && Styles.dragged,
      )}
      data-drop={drop}
      onContextMenu={onContextMenu}
    >
      <header>{tags.length > 0 ? tr.slideTags$(label, tags.join(", ")) : label}</header>
      <SlidePreview
        className={Styles.preview}
        deck={deck}
        index={index}
        activity={activity}
        resolveUrl={resolveUrl}
        slideStyle={slideStyle}
      />
      {/* The preview is not interactive: this button covers it. */}
      <button
        type="button"
        aria-label={label}
        aria-current={active}
        aria-pressed={selected}
        onClick={(event) => onSelect(getSelectionMode(event))}
        onPointerDown={onPointerDown}
      />
    </li>
  );
}
