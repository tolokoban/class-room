/**
 * CSS variables defined on each slide, to be used in the CSS of the styles (with `calc()`,
 * `counter-reset`…). They only count the enabled slides, the activities included:
 * - `--slide-index`: index of the slide (from 0);
 * - `--slide-count`: number of slides;
 * - `--tag-{TAG}-index`: index of the slide among the slides with the tag `TAG` (from 0),
 *   only on the slides with this tag;
 * - `--tag-{TAG}-count`: number of slides with the tag `TAG`, on all the slides.
 *
 * A disabled slide gets the indexes it would have if it was enabled, but it is not counted.
 */

import { isSlideContent, type SlideSource } from "./deck";

/** Values of the CSS variables of a slide, by name (`--slide-index`…). */
export type SlideVariables = Record<`--${string}`, string>;

/** The variables of each slide of the decks already seen (see `getSlideVariables()`). */
const cache = new WeakMap<SlideSource[], SlideVariables[]>();

/**
 * @returns The CSS variables of the slide at `index` in `value` (see `variables.ts`).
 * They are computed once for all the slides of `value`.
 */
export function getSlideVariables(value: SlideSource[], index: number): SlideVariables {
  let all = cache.get(value);
  if (!all) {
    all = computeSlideVariables(value);
    cache.set(value, all);
  }
  return all[index] ?? {};
}

export const SLIDE_INDEX_VARIABLE = "--slide-index";
export const SLIDE_COUNT_VARIABLE = "--slide-count";

/** @returns The name of the CSS variable `--tag-{TAG}-index` or `--tag-{TAG}-count`. */
export function getTagVariable(tag: string, kind: "index" | "count"): `--${string}` {
  return `--tag-${tag}-${kind}`;
}

function computeSlideVariables(value: SlideSource[]): SlideVariables[] {
  const slides = value.map((source) => ({
    enabled: !(source !== null && isSlideContent(source) && source.disabled),
    tags: source !== null && isSlideContent(source) ? (source.tags ?? []) : [],
  }));
  const counts = new Map<string, number>();
  for (const { enabled, tags } of slides) {
    for (const tag of tags) counts.set(tag, (counts.get(tag) ?? 0) + (enabled ? 1 : 0));
  }
  const slideCount = slides.filter(({ enabled }) => enabled).length;
  /** Number of enabled slides seen so far, with each tag. */
  const seen = new Map<string, number>();
  let slideIndex = 0;
  return slides.map(({ enabled, tags }) => {
    const variables: SlideVariables = {
      [SLIDE_INDEX_VARIABLE]: String(slideIndex),
      [SLIDE_COUNT_VARIABLE]: String(slideCount),
    };
    for (const [tag, count] of counts) variables[getTagVariable(tag, "count")] = String(count);
    for (const tag of tags) {
      const tagIndex = seen.get(tag) ?? 0;
      variables[getTagVariable(tag, "index")] = String(tagIndex);
      if (enabled) seen.set(tag, tagIndex + 1);
    }
    if (enabled) slideIndex++;
    return variables;
  });
}
