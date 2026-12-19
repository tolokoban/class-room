import { SlideStyle } from "@/components/ViewSlide";
import { PresentationSlide } from "@/service/calls/presentation";
import { SLIDE_MAX_TAGS } from "@/service/calls/presentation-tags";

/** What is saved at once: the slides and the styles of the presentation. */
export interface EditorContent {
  slides: PresentationSlide[];
  style: SlideStyle;
}

/** A slide in the editor: the key identifies it as long as the editor is open. */
export interface EditorSlide extends PresentationSlide {
  key: number;
}

let nextKey = 1;

/**
 * `enabled` and `tags` are missing in the drafts stored before they existed: the slide is enabled
 * and has no tags then.
 */
export function makeEditorSlide({
  markdown,
  activity,
  enabled,
  tags,
}: PresentationSlide): EditorSlide {
  return { key: nextKey++, markdown, activity, enabled: enabled ?? true, tags: [...(tags ?? [])] };
}

/** @returns The slides with `slide` just after the one called `after` (or at the end). */
export function insertSlide(
  slides: EditorSlide[],
  slide: EditorSlide,
  after: number | null,
): EditorSlide[] {
  const index = slides.findIndex(({ key }) => key === after);
  return index < 0
    ? [...slides, slide]
    : [...slides.slice(0, index + 1), slide, ...slides.slice(index + 1)];
}

/**
 * @param gap Where to put the slide: before the slide currently at this index
 * (the number of slides to put it at the end).
 * @returns The same array if the order does not change.
 */
export function moveSlide(slides: EditorSlide[], key: number, gap: number): EditorSlide[] {
  const index = slides.findIndex((slide) => slide.key === key);
  if (index < 0 || gap === index || gap === index + 1) return slides;

  const others = slides.filter((slide) => slide.key !== key);
  const target = gap > index ? gap - 1 : gap;
  return [...others.slice(0, target), slides[index], ...others.slice(target)];
}

/**
 * @returns The key of the slide to select when the slides `keys` are deleted: the first remaining
 * one after the last deleted slide, or else the last remaining one before it.
 */
export function getNeighbour(slides: EditorSlide[], keys: readonly number[]): number | null {
  const deleted = new Set(keys);
  const last = findLastSelected(slides, deleted);
  const isKept = ({ key }: EditorSlide) => !deleted.has(key);
  const before = slides.slice(0, Math.max(last, 0)).filter(isKept);
  return (slides.slice(last + 1).find(isKept) ?? before[before.length - 1])?.key ?? null;
}

/** @returns The index of the last slide whose key is in `keys`, or -1. */
function findLastSelected(slides: EditorSlide[], keys: ReadonlySet<number>): number {
  for (let index = slides.length - 1; index >= 0; index--) {
    if (keys.has(slides[index].key)) return index;
  }
  return -1;
}

/**
 * Copy the slides `keys`, in the order of the presentation, and insert the copies just after
 * the last of them. With slides A, B, C, D and `keys` A and C, the result is A, B, C, A', C', D.
 * @returns The new slides, and the copies.
 */
export function duplicateSlides(
  slides: EditorSlide[],
  keys: readonly number[],
): { slides: EditorSlide[]; copies: EditorSlide[] } {
  const selected = new Set(keys);
  const copies = slides.filter(({ key }) => selected.has(key)).map(makeEditorSlide);
  const last = findLastSelected(slides, selected);
  if (last < 0) return { slides, copies };

  return { slides: [...slides.slice(0, last + 1), ...copies, ...slides.slice(last + 1)], copies };
}

/**
 * How a click changes the selection: `single` selects only this slide, `toggle` (`Ctrl`) adds
 * or removes it, `range` (`Shift`) selects all the slides between the active one and it.
 */
export type SelectionMode = "single" | "toggle" | "range";

/**
 * @param selection Keys of the selected slides. The first one is the active slide.
 * @returns The selection after a click on the slide `key`. It is never empty: the last selected
 * slide can't be removed with `toggle`. When the active slide is removed, the next selected one
 * becomes the active slide.
 */
export function updateSelection(
  slides: EditorSlide[],
  selection: readonly number[],
  key: number,
  mode: SelectionMode,
): number[] {
  const [active] = selection;
  if (mode === "toggle") {
    if (!selection.includes(key)) return [...selection, key];

    return selection.length > 1 ? selection.filter((item) => item !== key) : [...selection];
  }
  if (mode === "single" || active === undefined) return [key];

  const from = slides.findIndex((slide) => slide.key === active);
  const to = slides.findIndex((slide) => slide.key === key);
  if (from < 0 || to < 0) return [key];

  const range = slides.slice(Math.min(from, to), Math.max(from, to) + 1).map((slide) => slide.key);
  return [active, ...range.filter((item) => item !== active)];
}

/**
 * Change the tags of several slides. Their other tags are kept, and a slide never has more
 * than `SLIDE_MAX_TAGS` tags (the last added ones are dropped).
 * @param added Tags to add to each slide (at the end, if it doesn't have them yet).
 * @param removed Tags to remove from each slide.
 */
export function changeTags(
  slides: EditorSlide[],
  keys: readonly number[],
  added: readonly string[],
  removed: readonly string[],
): EditorSlide[] {
  const selected = new Set(keys);
  return slides.map((slide) => {
    if (!selected.has(slide.key)) return slide;

    const kept = slide.tags.filter((tag) => !removed.includes(tag));
    const tags = [...new Set([...kept, ...added])].slice(0, SLIDE_MAX_TAGS);
    return { ...slide, tags };
  });
}

/** @returns All the tags of `slides`, without duplicates, in the order they appear. */
export function collectTags(slides: readonly PresentationSlide[]): string[] {
  return [...new Set(slides.flatMap(({ tags }) => tags))];
}

/**
 * What is sent to the backend.
 * @param placeholders Texts displayed during the upload of the images: they are not saved,
 * otherwise they would stay forever if the page is closed before the end of the upload.
 */
export function toPayload(
  slides: EditorSlide[],
  placeholders: ReadonlySet<string>,
): PresentationSlide[] {
  return slides.map(({ markdown, activity, enabled, tags }) => {
    let text = markdown;
    for (const placeholder of placeholders) text = text?.replace(placeholder, () => "") ?? null;
    return { markdown: text, activity, enabled, tags };
  });
}
