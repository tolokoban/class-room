import { isType$ } from "@tolokoban/type-guards";

import { sanitizeSlideStyle } from "@/components/ViewSlide";

import { EditorContent } from "./slides";

/**
 * Copy of the slides that could not be saved, in the local storage: they are not lost if the page
 * is closed, or if the session has expired (the editor disappears behind the login page).
 */
export interface SlidesDraft extends EditorContent {
  /** Revision of the slides that have been changed. */
  revision: number;
}

function getKey(presentationId: number): string {
  return `presentation-editor/draft/${presentationId}`;
}

export function saveDraft(presentationId: number, draft: SlidesDraft) {
  try {
    window.localStorage.setItem(getKey(presentationId), JSON.stringify(draft));
  } catch {
    // There is no more room: the draft is just not kept.
  }
}

export function deleteDraft(presentationId: number) {
  try {
    window.localStorage.removeItem(getKey(presentationId));
  } catch {
    // Local storage is disabled.
  }
}

/**
 * @returns The draft of this presentation, or `null`. The drafts stored before the styles
 * existed get the default styles (and `makeEditorSlide()` fixes the slides without tags).
 */
export function loadDraft(presentationId: number): SlidesDraft | null {
  try {
    const draft: unknown = JSON.parse(
      window.localStorage.getItem(getKey(presentationId)) ?? "null",
    );
    if (
      !isType$<Omit<SlidesDraft, "style">>(draft, {
        revision: "number",
        slides: ["array", { markdown: ["|", "null", "string"], activity: ["|", "null", "string"] }],
      })
    ) {
      return null;
    }
    const { revision, slides } = draft;
    return { revision, slides, style: sanitizeSlideStyle((draft as { style?: unknown }).style) };
  } catch {
    return null;
  }
}
