import { IconAdd, Theme, ViewButton } from "@tolokoban/ui";

import { useDeck } from "@/components/SlidePreview";

import { EditorSlide } from "../slides";
import { useAddMenu, useDeferredSlides, useReorder } from "./hooks";
import { SlideItem } from "./SlideItem";
import { useTranslation } from "./translation";

import Styles from "./SlideList.module.css";

const $ = Theme.classNames;

export interface SlideListProps {
  className?: string;
  slides: EditorSlide[];
  /** Key of the selected slide. */
  selected: number | null;
  onSelect(this: void, key: number): void;
  onAdd(this: void, type: "markdown" | "activity"): void;
  /** Called once the user has confirmed. */
  onDelete(this: void, key: number): void;
  /** @param gap The slide must be moved before the one currently at this index. */
  onMove(this: void, key: number, gap: number): void;
}

/** Previews of all the slides, reordered with drag & drop, and a button to add one. */
export function SlideList({
  className,
  slides,
  selected,
  onSelect,
  onAdd,
  onDelete,
  onMove,
}: SlideListProps) {
  const tr = useTranslation();
  const displayed = useDeferredSlides(slides);
  const deck = useDeck(displayed);
  const { refList, drag, startDrag, listHandlers } = useReorder(displayed.length, onMove);
  const menu = useAddMenu(onAdd);

  return (
    <div className={$.join(className, Styles.slideList)}>
      <ul ref={refList} {...listHandlers}>
        {displayed.map((slide, index) => (
          <SlideItem
            key={slide.key}
            deck={deck}
            index={index}
            activity={slide.activity}
            selected={slide.key === selected}
            dragged={slide.key === drag?.key}
            drop={drag?.gap === index ? "before" : drag?.gap === index + 1 ? "after" : undefined}
            onSelect={() => onSelect(slide.key)}
            onDelete={() => onDelete(slide.key)}
            onPointerDown={(event) => startDrag(event, slide.key)}
          />
        ))}
      </ul>
      <footer ref={menu.refAnchor}>
        <ViewButton icon={IconAdd} onClick={menu.open}>
          {tr.add}
        </ViewButton>
      </footer>
      {menu.element}
    </div>
  );
}
