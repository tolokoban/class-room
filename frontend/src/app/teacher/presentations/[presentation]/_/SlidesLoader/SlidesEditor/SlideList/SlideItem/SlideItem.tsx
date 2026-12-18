import { IconDelete, Theme, ViewFloatingButton } from "@tolokoban/ui";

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
  selected: boolean;
  /** This slide is being moved. */
  dragged: boolean;
  /** Display a line where the dragged slide will be dropped. */
  drop?: "before" | "after";
  onSelect(this: void): void;
  onDelete(this: void): void;
  onPointerDown(this: void, event: React.PointerEvent): void;
  onContextMenu(this: void, event: React.MouseEvent): void;
}

/** Preview of a slide, with a floating button to delete it, and a context menu. */
export function SlideItem({
  className,
  deck,
  index,
  activity,
  slideStyle,
  selected,
  dragged,
  drop,
  onSelect,
  onDelete,
  onPointerDown,
  onContextMenu,
}: SlideItemProps) {
  const tr = useTranslation();
  const { ref, askDelete } = useSlideItem(index, selected, onDelete);
  const resolveUrl = useOwnImageUrlResolver();

  return (
    <li
      ref={ref}
      className={$.join(
        className,
        Styles.slideItem,
        selected && Styles.selected,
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
      <ViewFloatingButton
        className={Styles.delete}
        size="S"
        color="error"
        icon={IconDelete}
        onClick={() => void askDelete()}
      />
    </li>
  );
}
