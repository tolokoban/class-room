import React from "react";

import { useModalDialog } from "@/components/ModalDialog";
import { SlideStyle } from "@/components/ViewSlide";
import { getPresentationImageIds, PresentationSlides } from "@/service/calls/presentation";
import { ApiError } from "@/service/calls/service";
import { trackSlidesSave, useServicePresentationSlidesSet } from "@/service/hooks/presentation";

import type { HelpPageId } from "@/app/help/_/pages";

import { deleteDraft, loadDraft, saveDraft } from "./draft";
import { RestoreDialog } from "./RestoreDialog";
import type { SlideEditorTab } from "./SlideEditor";
import { SaveState, SlidesSaver } from "./saver";
import {
  changeTags,
  collectTags,
  duplicateSlides,
  EditorContent,
  EditorSlide,
  getNeighbour,
  insertSlide,
  makeEditorSlide,
  moveSlide,
  SelectionMode,
  toPayload,
  updateSelection,
} from "./slides";

/**
 * State of the editor: the slides, the selected ones, the styles of the presentation,
 * and their automatic save.
 */
export function useSlidesEditor(presentationId: number, initial: PresentationSlides) {
  const [slides, setSlides] = React.useState(() => initial.slides.map(makeEditorSlide));
  const [style, setStyle] = React.useState(initial.style);
  const [tab, setTab] = React.useState<SlideEditorTab>("slide");
  const selection = useSelection(slides);
  const selectedKey = selection.keys[0] ?? null;
  const select = selection.selectOnly;
  const [placeholders] = React.useState(() => new Set<string>());
  const { saveState, saver } = useAutosave(presentationId, initial.revision);
  const change = (update: (slides: EditorSlide[]) => EditorSlide[]) => setSlides(update);
  const refSaved = React.useRef({ slides, style });
  React.useEffect(() => {
    // Nothing has changed yet.
    if (refSaved.current.slides === slides && refSaved.current.style === style) return;

    refSaved.current = { slides, style };
    saver.update({ slides: toPayload(slides, placeholders), style });
  }, [slides, style, saver, placeholders]);
  const restoreDialog = useDraftRestoration(presentationId, initial, (restored) => {
    const next = restored.slides.map(makeEditorSlide);
    setSlides(next);
    setStyle(restored.style);
    select(next[0]?.key ?? null);
  });

  const selected = slides.find(({ key }) => key === selectedKey) ?? null;

  return {
    /** Must be rendered. */
    restoreDialog,
    /** Active tab of the edition of a markdown slide. */
    tab,
    setTab,
    /** The page of the help about what is displayed. */
    helpPage: getHelpPage(selected, tab),
    slides,
    /** Styles of the whole presentation. */
    style,
    /** All the tags of the slides, sorted. */
    tags: useSortedTags(slides),
    changeStyle: (update: (style: SlideStyle) => SlideStyle) => setStyle(update),
    /** The active slide: the one that is edited. */
    selected,
    /** Keys of the selected slides. The first one is the active slide. */
    selection: selection.keys,
    /** Change the selection after a click on the slide `key`. */
    select: selection.select,
    /** Texts displayed during the upload of the images (see `toPayload()`). */
    placeholders,
    /** Insert a slide after the selected one, and select it. */
    add: (type: "markdown" | "activity") => {
      const slide = makeEditorSlide(
        type === "markdown"
          ? { markdown: "", activity: null, enabled: true, tags: [] }
          : { markdown: null, activity: "", enabled: true, tags: [] },
      );
      change((current) => insertSlide(current, slide, selectedKey));
      select(slide.key);
    },
    /** Insert copies of slides just after the last of them, and select the copies. */
    duplicate: (keys: number[]) => {
      const result = duplicateSlides(slides, keys);
      if (result.copies.length === 0) return;

      change(() => result.slides);
      selection.set(result.copies.map(({ key }) => key));
    },
    remove: (keys: number[]) => {
      if (selection.keys.some((key) => keys.includes(key))) select(getNeighbour(slides, keys));
      change((current) => current.filter((slide) => !keys.includes(slide.key)));
    },
    move: (key: number, gap: number) => change((current) => moveSlide(current, key, gap)),
    /** Enable or disable slides. */
    enable: (keys: number[], enabled: boolean) =>
      change((current) =>
        current.map((slide) => (keys.includes(slide.key) ? { ...slide, enabled } : slide)),
      ),
    /** Add tags to slides, and remove others. */
    changeTags: (keys: number[], added: string[], removed: string[]) =>
      change((current) => changeTags(current, keys, added, removed)),
    /** Change the content of a slide. Nothing happens if it has been deleted. */
    change: (key: number, update: (slide: EditorSlide) => Partial<EditorSlide>) =>
      change((current) =>
        current.map((slide) => (slide.key === key ? { ...slide, ...update(slide) } : slide)),
      ),
    /** IDs of the images used by the slides and the styles, even the ones that are not saved yet. */
    usedImages: useUsedImages(slides, style),
    saveState,
    saveNow: () => void saver.flush(),
    /** Save the slides now. */
    flush: () => saver.flush(),
    /** Forget the changes that are not saved. */
    discard: () => {
      saver.discard();
      deleteDraft(presentationId);
    },
  };
}

/**
 * The selected slides (the first one is the active one). The keys of the slides that
 * do not exist anymore are ignored.
 */
function useSelection(slides: EditorSlide[]) {
  const [selection, setSelection] = React.useState<number[]>(() =>
    slides[0] ? [slides[0].key] : [],
  );
  const keys = React.useMemo(
    () => selection.filter((key) => slides.some((slide) => slide.key === key)),
    [selection, slides],
  );

  return {
    keys,
    set: setSelection,
    /** Select only one slide (or none). */
    selectOnly: (key: number | null) => setSelection(key === null ? [] : [key]),
    select: (key: number, mode: SelectionMode) =>
      setSelection(updateSelection(slides, keys, key, mode)),
  };
}

/** @returns All the tags of the slides, sorted, without duplicates. */
function useSortedTags(slides: EditorSlide[]): string[] {
  return React.useMemo(() => collectTags(slides).sort(), [slides]);
}

/** @returns The IDs of the images used by the slides, and by the CSS of the pages of the styles. */
function useUsedImages(slides: EditorSlide[], style: SlideStyle): ReadonlySet<number> {
  return React.useMemo(
    () =>
      new Set([
        ...slides.flatMap(({ markdown }) => getPresentationImageIds(markdown ?? "")),
        ...getPresentationImageIds(JSON.stringify(style)),
      ]),
    [slides, style],
  );
}

/**
 * The slides are saved shortly after the last change and when the editor is closed. The changes
 * that can't be saved are kept in the local storage (see `draft.ts`).
 */
function useAutosave(presentationId: number, revision: number) {
  const [saveState, setSaveState] = React.useState<SaveState>("saved");
  const service = useServicePresentationSlidesSet();
  const [saver] = React.useState(() => {
    const newSaver = new SlidesSaver<EditorContent>({
      revision,
      save: (current, { slides, style }) =>
        service.mutate({ presentationId, revision: current, slides, style }),
      isConflict: (error) =>
        error instanceof ApiError && error.code === ApiError.PRESENTATION_SLIDES_SET_CONFLICT,
      // The draft is not deleted by an effect on `saveState`: it is "saved" when the editor
      // is opened, and the draft of the last time would be lost.
      onStateChange: (state) => {
        setSaveState(state);
        if (state === "saved") deleteDraft(presentationId);
        if (state === "error" || state === "conflict") storeDraft(presentationId, newSaver);
      },
    });
    return newSaver;
  });
  React.useEffect(() => {
    /** The tab is being closed: a draft is stored, because the request may not have the time to end. */
    const handleHide = () => {
      if (!saver.unsaved) return;

      storeDraft(presentationId, saver);
      void saver.flush().then(() => {
        if (!saver.unsaved) deleteDraft(presentationId);
      });
    };
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (saver.unsaved) event.preventDefault();
    };
    window.addEventListener("pagehide", handleHide);
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("pagehide", handleHide);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      if (!saver.unsaved) return;

      storeDraft(presentationId, saver);
      trackSlidesSave(
        presentationId,
        saver.flush().then(() => {
          if (!saver.unsaved) deleteDraft(presentationId);
        }),
      );
    };
  }, [saver, presentationId]);

  return { saveState, saver };
}

function storeDraft(presentationId: number, saver: SlidesSaver<EditorContent>) {
  if (saver.unsaved) {
    saveDraft(presentationId, { revision: saver.revision, ...saver.unsaved });
  }
}

/**
 * When the editor is opened, restore the changes that could not be saved the last time.
 * If the slides have been saved since then (in another tab), the teacher chooses.
 * @returns The dialog to render.
 */
function useDraftRestoration(
  presentationId: number,
  initial: PresentationSlides,
  onRestore: (content: EditorContent) => void,
) {
  const dialog = useModalDialog();
  const refDone = React.useRef(false);
  React.useEffect(() => {
    if (refDone.current) return;

    refDone.current = true;
    const draft = loadDraft(presentationId);
    if (!draft) return;

    const isSame =
      JSON.stringify(draft.slides) === JSON.stringify(initial.slides) &&
      JSON.stringify(draft.style) === JSON.stringify(initial.style);
    if (isSame) {
      deleteDraft(presentationId);
    } else if (draft.revision === initial.revision) {
      onRestore(draft);
    } else {
      dialog.show(
        <RestoreDialog
          onKeep={() => {
            dialog.hide();
            deleteDraft(presentationId);
          }}
          onRestore={() => {
            dialog.hide();
            onRestore(draft);
          }}
        />,
      );
    }
    // Only once, when the editor is opened.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return dialog.element;
}

/** @returns The page of the help about the edition of `slide` in the tab `tab`. */
function getHelpPage(slide: EditorSlide | null, tab: SlideEditorTab): HelpPageId {
  if (!slide || slide.activity !== null) return "presentation-editor";

  return tab === "styles" ? "presentation-styles" : "presentation-markdown";
}
