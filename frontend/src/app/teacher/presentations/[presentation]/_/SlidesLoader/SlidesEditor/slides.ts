import { SlideStyle } from "@/components/ViewSlide";
import { PresentationSlide } from "@/service/calls/presentation";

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

/** `enabled` is missing in the drafts stored before it existed: the slide is enabled then. */
export function makeEditorSlide({ markdown, activity, enabled }: PresentationSlide): EditorSlide {
  return { key: nextKey++, markdown, activity, enabled: enabled ?? true };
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

/** @returns The key of the slide to select when `key` is deleted: the next one, or the previous. */
export function getNeighbour(slides: EditorSlide[], key: number): number | null {
  const index = slides.findIndex((slide) => slide.key === key);
  return (slides[index + 1] ?? slides[index - 1])?.key ?? null;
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
  return slides.map(({ markdown, activity, enabled }) => {
    let text = markdown;
    for (const placeholder of placeholders) text = text?.replace(placeholder, () => "") ?? null;
    return { markdown: text, activity, enabled };
  });
}
