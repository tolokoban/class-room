import { IconAdd, IconExport, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import { SlideStyle } from "@/components/ViewSlide";

import { EditorSlide, SelectionMode } from "../slides";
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
  /** Keys of the selected slides. The first one is the active slide. */
  selection: number[];
  /** A click on a preview (`Ctrl` and `Shift` give the `mode`). */
  onSelect(this: void, key: number, mode: SelectionMode): void;
  onAdd(this: void, type: "markdown" | "activity"): void;
  /** Insert copies of the slides just after the last of them. */
  onDuplicate(this: void, keys: number[]): void;
  /** Called once the user has confirmed. */
  onDelete(this: void, keys: number[]): void;
  /** @param gap The slide must be moved before the one currently at this index. */
  onMove(this: void, key: number, gap: number): void;
  onEnable(this: void, keys: number[], enabled: boolean): void;
  /** Add tags to each slide, and remove others. */
  onChangeTags(this: void, keys: number[], added: string[], removed: string[]): void;
}

/**
 * Previews of all the slides, reordered with drag & drop, with floating buttons to add one
 * and to export the presentation as PDF. Several slides can be selected with `Ctrl` and `Shift`.
 * The context menu of a preview works on the selection: it shows the active slide in fullscreen,
 * exports the slides (WEBP for one, PDF for several), duplicates, enables or disables, tags
 * or deletes them.
 */
export function SlideList({
  className,
  name,
  slides,
  slideStyle,
  selection,
  ...handlers
}: SlideListProps) {
  const tr = useTranslation();
  const list = useSlideList(name, slides, selection, handlers);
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
            tags={slide.tags}
            active={slide.key === selection[0]}
            selected={selection.includes(slide.key)}
            dragged={slide.key === drag?.key}
            drop={drag?.gap === index ? "before" : drag?.gap === index + 1 ? "after" : undefined}
            onSelect={(mode) => handlers.onSelect(slide.key, mode)}
            onPointerDown={(event) => list.startDrag(event, slide.key)}
            onContextMenu={(event) => list.slideMenu.open(event, slide.key)}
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
      {list.slideMenu.dialogElement}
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
