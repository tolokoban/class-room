import { isType$ } from "@tolokoban/type-guards";

import { PresentationSlide } from "@/service/calls/presentation";

/**
 * Copy of the slides that could not be saved, in the local storage: they are not lost if the page
 * is closed, or if the session has expired (the editor disappears behind the login page).
 */
export interface SlidesDraft {
  /** Revision of the slides that have been changed. */
  revision: number;
  slides: PresentationSlide[];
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

/** @returns The draft of this presentation, or `null`. */
export function loadDraft(presentationId: number): SlidesDraft | null {
  try {
    const draft: unknown = JSON.parse(
      window.localStorage.getItem(getKey(presentationId)) ?? "null",
    );
    return isType$<SlidesDraft>(draft, {
      revision: "number",
      slides: ["array", { markdown: ["|", "null", "string"], activity: ["|", "null", "string"] }],
    })
      ? draft
      : null;
  } catch {
    return null;
  }
}
