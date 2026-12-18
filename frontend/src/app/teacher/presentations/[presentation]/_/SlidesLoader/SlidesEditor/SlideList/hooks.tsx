import {
  IconCopy,
  IconDelete,
  IconExport,
  IconFullscreen,
  IconHide,
  IconShow,
} from "@tolokoban/ui";
import React from "react";

import { EditorSlide } from "../slides";
import { ExportDialog } from "./ExportDialog";
import { ExportJob } from "./SlideExporter";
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

/**
 * State and handlers of `SlideList`: the displayed slides, their reordering, the menus,
 * the fullscreen show and the export.
 */
export function useSlideList(
  name: string,
  slides: EditorSlide[],
  {
    onAdd,
    onDuplicate,
    onDelete,
    onMove,
    onEnable,
  }: {
    onAdd: (type: "markdown" | "activity") => void;
    onDuplicate: (key: number) => void;
    /** Called once the user has confirmed. */
    onDelete: (key: number) => void;
    onMove: (key: number, gap: number) => void;
    onEnable: (key: number, enabled: boolean) => void;
  },
) {
  const displayed = useDeferredSlides(slides);
  const reorder = useReorder(displayed.length, onMove);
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
    addMenu: useAddMenu(onAdd),
    slideMenu: useSlideMenu(show.open, exporter.exportWebp, { onDuplicate, onDelete, onEnable }),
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
 * Context menu of the previews of the slides.
 * @param onPreview Must be called in the click handler (it enters the fullscreen).
 * It is not offered for a disabled slide: it is not part of the show.
 * @param actions Called with the key of the slide (`onDelete` once the user has confirmed).
 */
export function useSlideMenu(
  onPreview: (index: number) => void,
  onExportWebp: (index: number) => void,
  {
    onDuplicate,
    onDelete,
    onEnable,
  }: {
    onDuplicate: (key: number) => void;
    onDelete: (key: number) => void;
    onEnable: (key: number, enabled: boolean) => void;
  },
) {
  const tr = useTranslation();
  const confirm = useConfirm();
  const menu = useContextMenu();
  const askDelete = async (index: number, key: number) => {
    const confirmed = await confirm({
      content: tr.deleteConfirm$(String(index + 1)),
      labelOK: tr.delete,
      accent: true,
    });
    if (confirmed) onDelete(key);
  };

  return {
    open: (event: React.MouseEvent, index: number, { key, enabled }: EditorSlide) =>
      menu.open(event, [
        ...(enabled
          ? [{ label: tr.preview, icon: <IconFullscreen />, onClick: () => onPreview(index) }]
          : []),
        {
          label: tr.exportWebp,
          icon: <IconExport />,
          onClick: () => onExportWebp(index),
        },
        {
          label: tr.duplicate,
          icon: <IconCopy />,
          onClick: () => onDuplicate(key),
        },
        enabled
          ? { label: tr.disable, icon: <IconHide />, onClick: () => onEnable(key, false) }
          : { label: tr.enable, icon: <IconShow />, onClick: () => onEnable(key, true) },
        {
          label: tr.delete,
          icon: <IconDelete />,
          onClick: () => void askDelete(index, key),
        },
      ]),
    element: menu.element,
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
