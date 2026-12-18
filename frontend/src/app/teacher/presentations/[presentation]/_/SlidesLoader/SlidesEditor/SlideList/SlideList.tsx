import { IconAdd, IconExport, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import { SlideStyle } from "@/components/ViewSlide";

import { EditorSlide } from "../slides";
import { useSlideList } from "./hooks";
import { SlideExporter } from "./SlideExporter";
import { SlideItem } from "./SlideItem";
import { useTranslation } from "./translation";
import { SlideShow } from "@/app/teacher/presentations/_/SlideShow";

import Styles from "./SlideList.module.css";

const $ = Theme.classNames;

export interface SlideListProps {
  className?: string;
  /** Name of the presentation, for the names of the exported files. */
  name: string;
  slides: EditorSlide[];
  /** Styles of the whole presentation. */
  slideStyle: SlideStyle;
  /** Key of the selected slide. */
  selected: number | null;
  onSelect(this: void, key: number): void;
  onAdd(this: void, type: "markdown" | "activity"): void;
  /** Insert a copy of the slide just after it. */
  onDuplicate(this: void, key: number): void;
  /** Called once the user has confirmed. */
  onDelete(this: void, key: number): void;
  /** @param gap The slide must be moved before the one currently at this index. */
  onMove(this: void, key: number, gap: number): void;
  onEnable(this: void, key: number, enabled: boolean): void;
}

/**
 * Previews of all the slides, reordered with drag & drop, with floating buttons to add one
 * and to export the presentation as PDF. The context menu of a preview shows it in
 * fullscreen, exports it as WEBP, duplicates it, enables or disables it, or deletes it.
 */
export function SlideList({
  className,
  name,
  slides,
  slideStyle,
  selected,
  ...handlers
}: SlideListProps) {
  const tr = useTranslation();
  const list = useSlideList(name, slides, handlers);
  const { displayed, deck, drag, show, exporter } = list;

  return (
    <div className={$.join(className, Styles.slideList)}>
      <ul ref={list.refList} {...list.listHandlers}>
        {displayed.map((slide, index) => (
          <SlideItem
            key={slide.key}
            deck={deck}
            index={index}
            activity={slide.activity}
            slideStyle={slideStyle}
            enabled={slide.enabled}
            selected={slide.key === selected}
            dragged={slide.key === drag?.key}
            drop={drag?.gap === index ? "before" : drag?.gap === index + 1 ? "after" : undefined}
            onSelect={() => handlers.onSelect(slide.key)}
            onPointerDown={(event) => list.startDrag(event, slide.key)}
            onContextMenu={(event) => list.slideMenu.open(event, index, slide)}
          />
        ))}
      </ul>
      <div ref={list.addMenu.refAnchor} className={Styles.actions}>
        <ViewTooltip content={tr.add}>
          <ViewFloatingButton icon={IconAdd} onClick={list.addMenu.open} />
        </ViewTooltip>
        <ViewTooltip content={tr.exportPdf}>
          <ViewFloatingButton
            icon={IconExport}
            enabled={displayed.length > 0 && exporter.job === null}
            onClick={exporter.exportPdf}
          />
        </ViewTooltip>
      </div>
      {list.addMenu.element}
      {list.slideMenu.element}
      {exporter.dialogElement}
      {exporter.job && (
        <SlideExporter
          job={exporter.job}
          deck={deck}
          activities={list.activities}
          slideStyle={slideStyle}
          resolveUrl={list.resolveUrl}
          onDone={exporter.done}
        />
      )}
      <SlideShow
        ref={show.refStage}
        deck={show.deck}
        index={show.index}
        activity={show.activity}
        slideStyle={slideStyle}
        onClick={show.handleClick}
      />
    </div>
  );
}
