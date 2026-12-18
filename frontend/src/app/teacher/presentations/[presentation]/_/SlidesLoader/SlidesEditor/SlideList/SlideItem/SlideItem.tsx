import { Theme } from "@tolokoban/ui";

import { SlidePreview, useOwnImageUrlResolver } from "@/components/SlidePreview";
import { SlideSource, SlideStyle } from "@/components/ViewSlide";

import { useSlideItem } from "./hooks";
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
  selected: boolean;
  /** This slide is being moved. */
  dragged: boolean;
  /** Display a line where the dragged slide will be dropped. */
  drop?: "before" | "after";
  onSelect(this: void): void;
  onPointerDown(this: void, event: React.PointerEvent): void;
  onContextMenu(this: void, event: React.MouseEvent): void;
}

/** Preview of a slide, with a context menu. */
export function SlideItem({
  className,
  deck,
  index,
  activity,
  slideStyle,
  enabled,
  selected,
  dragged,
  drop,
  onSelect,
  onPointerDown,
  onContextMenu,
}: SlideItemProps) {
  const tr = useTranslation();
  const ref = useSlideItem(selected);
  const resolveUrl = useOwnImageUrlResolver();

  return (
    <li
      ref={ref}
      className={$.join(
        className,
        Styles.slideItem,
        selected && Styles.selected,
        !enabled && Styles.disabled,
        dragged && Styles.dragged,
      )}
      data-drop={drop}
      onContextMenu={onContextMenu}
    >
      <SlidePreview
        deck={deck}
        index={index}
        activity={activity}
        resolveUrl={resolveUrl}
        slideStyle={slideStyle}
      />
      {/* The preview is not interactive: this button covers it. */}
      <button
        type="button"
        aria-label={tr.slide$(String(index + 1))}
        aria-current={selected}
        onClick={onSelect}
        onPointerDown={onPointerDown}
      />
    </li>
  );
}
