import {
  IconCopy,
  IconDelete,
  IconEdit,
  IconExport,
  IconFullscreen,
  IconHide,
  IconShow,
} from "@tolokoban/ui";
import React from "react";

import { collectTags, EditorSlide, SelectionMode } from "../slides";
import { ExportDialog } from "./ExportDialog";
import { ExportJob } from "./SlideExporter";
import { TagsDialog } from "./TagsDialog";
import { useTranslation } from "./translation";
import { useSlideShow } from "@/app/teacher/presentations/_/SlideShow";
import { useConfirm } from "@/components/Confirm";
import { useContextMenu } from "@/components/ContextMenu";
import { FileIcon } from "@/components/FileIcon";
import { useModalDialog } from "@/components/ModalDialog";
import { useDeck, useOwnImageUrlResolver } from "@/components/SlidePreview";

/** The mouse must move that far (in pixels) to start a drag: otherwise it is a click. */
const DRAG_THRESHOLD = 5;
/** The list scrolls when the mouse is at this distance (in pixels) of its top or bottom. */
const SCROLL_ZONE = 48;
/** Speed of this scroll, in pixels per frame. */
const SCROLL_STEP = 10;

/** What `SlideList` tells its parent (see `SlideListProps`). */
export interface SlideListHandlers {
  onSelect: (key: number, mode: SelectionMode) => void;
  onAdd: (type: "markdown" | "activity") => void;
  onDuplicate: (keys: number[]) => void;
  /** Called once the user has confirmed. */
  onDelete: (keys: number[]) => void;
  onMove: (key: number, gap: number) => void;
  onEnable: (keys: number[], enabled: boolean) => void;
  onChangeTags: (keys: number[], added: string[], removed: string[]) => void;
}

/**
 * State and handlers of `SlideList`: the displayed slides, their reordering, the menus,
 * the fullscreen show and the export.
 * @param selection Keys of the selected slides. The first one is the active slide.
 */
export function useSlideList(
  name: string,
  slides: EditorSlide[],
  selection: number[],
  handlers: SlideListHandlers,
) {
  const displayed = useDeferredSlides(slides);
  const reorder = useReorder(displayed.length, handlers.onMove);
  const show = useSlideShow(displayed, reorder.refList);
  const exporter = useExport(name, displayed.length);
  return {
    ...reorder,
    displayed,
    deck: useDeck(displayed),
    activities: React.useMemo(() => displayed.map(({ activity }) => activity), [displayed]),
    resolveUrl: useOwnImageUrlResolver(),
    show,
    exporter,
    addMenu: useAddMenu(handlers.onAdd),
    slideMenu: useSlideMenu(displayed, selection, {
      ...handlers,
      onPreview: show.open,
      onExportWebp: exporter.exportWebp,
      onExportSelection: exporter.exportSelection,
    }),
  };
}

/**
 * Rendering all the previews is slow: React does it when the user stops typing.
 * Otherwise (slides added, deleted or moved), the list is updated immediately.
 */
export function useDeferredSlides(slides: EditorSlide[]): EditorSlide[] {
  const deferred = React.useDeferredValue(slides);
  const isSameList =
    deferred.length === slides.length &&
    deferred.every(({ key, activity }, index) => {
      const slide = slides[index];
      return key === slide.key && activity === slide.activity;
    });
  return isSameList ? deferred : slides;
}

/** Menu of the button `[Add]`: it asks for the type of the new slide. */
export function useAddMenu(onAdd: (type: "markdown" | "activity") => void) {
  const tr = useTranslation();
  const menu = useContextMenu();
  const refAnchor = React.useRef<HTMLDivElement | null>(null);

  return {
    refAnchor,
    // The button is at the bottom of the column.
    open: () =>
      menu.openAt(
        refAnchor.current,
        [
          {
            label: tr.markdown,
            icon: <FileIcon kind="markdown" />,
            onClick: () => onAdd("markdown"),
          },
          {
            label: tr.activity,
            icon: <FileIcon kind="document" />,
            onClick: () => onAdd("activity"),
          },
        ],
        true,
      ),
    element: menu.element,
  };
}

/**
 * Context menu of the previews of the slides. It works on all the selected slides: a right click
 * on a slide that is not selected selects it alone first.
 * @param slides The displayed slides.
 * @param selection Keys of the selected slides. The first one is the active slide.
 * @param actions `onPreview` must be called in the click handler (it enters the fullscreen):
 * it is not offered for a disabled slide, that is not part of the show.
 */
export function useSlideMenu(
  slides: EditorSlide[],
  selection: number[],
  actions: SlideListHandlers & {
    onPreview: (index: number) => void;
    onExportWebp: (index: number) => void;
    onExportSelection: (indexes: number[]) => void;
  },
) {
  const tr = useTranslation();
  const menu = useContextMenu();
  const askDelete = useDeleteConfirmation(actions.onDelete);
  const tagsDialog = useTagsDialog(slides, actions.onChangeTags);

  return {
    open: (event: React.MouseEvent, key: number) => {
      const keys = selection.includes(key) ? selection : [key];
      if (keys !== selection) actions.onSelect(key, "single");
      const indexes = slides.flatMap((slide, index) => (keys.includes(slide.key) ? [index] : []));
      const active = slides.findIndex((slide) => slide.key === keys[0]);
      // The displayed slides are deferred: they may not contain a slide that has just been added.
      if (active < 0) return;

      const { enabled } = slides[active];
      menu.open(event, [
        ...(enabled
          ? [
              {
                label: tr.preview,
                icon: <IconFullscreen />,
                onClick: () => actions.onPreview(active),
              },
            ]
          : []),
        keys.length > 1
          ? {
              label: tr.exportPdf,
              icon: <IconExport />,
              onClick: () => actions.onExportSelection(indexes),
            }
          : {
              label: tr.exportWebp,
              icon: <IconExport />,
              onClick: () => actions.onExportWebp(active),
            },
        { label: tr.duplicate, icon: <IconCopy />, onClick: () => actions.onDuplicate(keys) },
        enabled
          ? { label: tr.disable, icon: <IconHide />, onClick: () => actions.onEnable(keys, false) }
          : { label: tr.enable, icon: <IconShow />, onClick: () => actions.onEnable(keys, true) },
        { label: tr.tags, icon: <IconEdit />, onClick: () => tagsDialog.open(keys) },
        { label: tr.delete, icon: <IconDelete />, onClick: () => void askDelete(indexes, keys) },
      ]);
    },
    element: menu.element,
    /** The dialog of the tags. */
    dialogElement: tagsDialog.element,
  };
}

/**
 * @returns A function that asks the confirmation before deleting slides.
 * @param onDelete Called with the keys, once the user has confirmed.
 */
function useDeleteConfirmation(onDelete: (keys: number[]) => void) {
  const tr = useTranslation();
  const confirm = useConfirm();
  return async (indexes: number[], keys: number[]) => {
    const confirmed = await confirm({
      content:
        keys.length > 1
          ? tr.deleteSelectionConfirm$(String(keys.length))
          : tr.deleteConfirm$(String(indexes[0] + 1)),
      labelOK: tr.delete,
      accent: true,
    });
    if (confirmed) onDelete(keys);
  };
}

/**
 * Dialog to add or remove the tags of slides. With several slides, it shows all their tags:
 * a tag removed in the dialog is removed from all of them, and a tag added is added to all.
 * @param slides The displayed slides: their tags are suggested.
 */
function useTagsDialog(
  slides: EditorSlide[],
  onChangeTags: (keys: number[], added: string[], removed: string[]) => void,
) {
  const tr = useTranslation();
  const dialog = useModalDialog();
  return {
    open: (keys: number[]) => {
      const selected = slides.filter(({ key }) => keys.includes(key));
      const initial = collectTags(selected);
      const index = slides.findIndex(({ key }) => key === keys[0]);
      dialog.show(
        <TagsDialog
          title={
            keys.length > 1
              ? tr.tagsSelectionTitle$(String(keys.length))
              : tr.tagsTitle$(String(index + 1))
          }
          initial={initial}
          suggestions={collectTags(slides).sort()}
          multiple={keys.length > 1}
          onCancel={dialog.hide}
          onValidate={(tags) => {
            dialog.hide();
            const added = tags.filter((tag) => !initial.includes(tag));
            const removed = initial.filter((tag) => !tags.includes(tag));
            if (added.length > 0 || removed.length > 0) onChangeTags(keys, added, removed);
          }}
        />,
      );
    },
    element: dialog.element,
  };
}

/**
 * Export of the slides: asks for the quality of the images, then gives the job
 * to `<SlideExporter>` (`job` is `null` when there is no export in progress).
 * @param name Name of the presentation, for the names of the files.
 * @param count Number of slides.
 */
export function useExport(name: string, count: number) {
  const tr = useTranslation();
  const dialog = useModalDialog();
  const [job, setJob] = React.useState<ExportJob | null>(null);
  const ask = (title: string, format: ExportJob["format"], indexes: number[], fileName: string) =>
    dialog.show(
      <ExportDialog
        title={title}
        onCancel={dialog.hide}
        onExport={(quality) => {
          dialog.hide();
          setJob({ format, indexes, quality, fileName: toFileName(fileName) });
        }}
      />,
    );

  return {
    job,
    exportPdf: () =>
      ask(
        tr.exportPdfTitle,
        "pdf",
        Array.from({ length: count }, (_, index) => index),
        name,
      ),
    exportWebp: (index: number) =>
      ask(tr.exportWebpTitle$(String(index + 1)), "webp", [index], `${name}-${index + 1}`),
    /** A PDF of some slides. */
    exportSelection: (indexes: number[]) =>
      ask(tr.exportSelectionTitle$(String(indexes.length)), "pdf", indexes, name),
    done: () => setJob(null),
    dialogElement: dialog.element,
  };
}

/** @returns `name` without the characters that are forbidden in the names of files. */
function toFileName(name: string): string {
  // oxlint-disable-next-line no-control-regex
  return name.replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_").trim() || "presentation";
}

interface Reorder {
  key: number;
  /** The slide will be moved before the one at this index. */
  gap: number;
}

/**
 * Drag & drop of the slides, with the mouse (a finger scrolls the list instead).
 * The list scrolls when the mouse is near its top or its bottom. `Escape` cancels.
 */
export function useReorder(count: number, onMove: (key: number, gap: number) => void) {
  const refList = React.useRef<HTMLUListElement | null>(null);
  const [drag, setDrag] = React.useState<Reorder | null>(null);
  const refDragged = React.useRef(false);
  const refAbort = React.useRef<AbortController | null>(null);
  React.useEffect(() => () => refAbort.current?.abort(), []);

  const startDrag = (event: React.PointerEvent, key: number) => {
    const list = refList.current;
    if (!list || count < 2 || event.button !== 0 || event.pointerType === "touch") return;

    const start = { x: event.clientX, y: event.clientY };
    const abort = new AbortController();
    const { signal } = abort;
    refAbort.current?.abort();
    refAbort.current = abort;
    let y = start.y;
    const stop = () => {
      abort.abort();
      setDrag(null);
    };
    const update = () => {
      const gap = findGap(list, y);
      setDrag((current) => (current?.gap === gap ? current : { key, gap }));
    };
    const scroll = () => {
      if (signal.aborted) return;

      const { top, bottom } = list.getBoundingClientRect();
      const step =
        y < top + SCROLL_ZONE ? -SCROLL_STEP : y > bottom - SCROLL_ZONE ? SCROLL_STEP : 0;
      if (step !== 0) {
        list.scrollTop += step;
        update();
      }
      requestAnimationFrame(scroll);
    };
    const handleMove = (evt: PointerEvent) => {
      y = evt.clientY;
      if (!refDragged.current) {
        if (Math.hypot(evt.clientX - start.x, y - start.y) < DRAG_THRESHOLD) return;

        refDragged.current = true;
        requestAnimationFrame(scroll);
      }
      update();
    };
    const handleUp = (evt: PointerEvent) => {
      stop();
      if (refDragged.current) onMove(key, findGap(list, evt.clientY));
    };
    const handleKey = (evt: KeyboardEvent) => {
      if (evt.key === "Escape") stop();
    };
    window.addEventListener("pointermove", handleMove, { signal });
    window.addEventListener("pointerup", handleUp, { signal });
    window.addEventListener("pointercancel", stop, { signal });
    window.addEventListener("keydown", handleKey, { signal });
  };

  return {
    refList,
    drag,
    startDrag,
    /** They ignore the click that ends a drag. */
    listHandlers: {
      onPointerDownCapture: () => {
        refDragged.current = false;
      },
      onClickCapture: (event: React.MouseEvent) => {
        // `detail` is 0 for a click made with the keyboard.
        if (refDragged.current && event.detail > 0) event.stopPropagation();
        refDragged.current = false;
      },
    },
  };
}

/** @returns The index of the first item whose middle is below `y` (in the window). */
function findGap(list: HTMLElement, y: number): number {
  const items = [...list.children];
  const index = items.findIndex((item) => {
    const { top, height } = item.getBoundingClientRect();
    return y < top + height / 2;
  });
  return index < 0 ? items.length : index;
}
