/*
 * Rules of the tags of the slides. This file has no dependency: the tests can use it
 * without a DOM.
 */

/** Maximum number of tags of a slide (see `presentation/slides-set`). */
export const SLIDE_MAX_TAGS = 20;

/** Maximum length of a tag of a slide. */
export const SLIDE_TAG_MAX_LENGTH = 32;

/**
 * Turns what the user typed into a valid tag (it may be empty): uppercase letters (A-Z), digits
 * and dashes. Accents are removed (`é` → `E`), spaces become dashes, the other characters are
 * dropped, and it is cut to `SLIDE_TAG_MAX_LENGTH` characters.
 */
export function sanitizeSlideTag(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/\s+/g, "-")
    .replace(/[^A-Z0-9-]/g, "")
    .slice(0, SLIDE_TAG_MAX_LENGTH);
}
