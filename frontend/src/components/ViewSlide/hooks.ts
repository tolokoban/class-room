import { useQuery } from "@tanstack/react-query";
import { useLangValue } from "@tolokoban/react-state";
import React from "react";

import {
  backgroundToCss,
  getSlideUrl,
  isSlideContent,
  parseDeck,
  type ParsedSlide,
  type SlideFile,
  type SlideSource,
} from "./deck";
import { getNumberings, type Numbering, type SlideStyle, slideStyleToCss } from "./style";
import { useTranslation } from "./translation";

/** Font size (in % of the default one) of a slide whose content fits. */
const MAX_FONT_SIZE = 100;
/** The font is never smaller than this: if the content is still too big, it scrolls. */
const MIN_FONT_SIZE = 60;
const FONT_SIZE_STEP = 5;

/**
 * Load the slides from the first one to the one at `index` (the previous slides
 * give the numbers of the titles and the background), and parse them.
 * The markdown files are only loaded once.
 * @param customResolveUrl Called first to resolve the URLs of the images and links. It should
 * be stable: the slide is rendered again when it changes.
 * @param slideStyle Style of the titles of the deck (numbering, fonts…).
 */
export function useViewSlide(
  value: SlideSource[],
  index: number,
  customResolveUrl?: (url: string) => string | undefined,
  slideStyle?: SlideStyle,
) {
  const tr = useTranslation();
  const lang = useLangValue();
  const last = Math.max(0, Math.min(index, value.length - 1));
  const urls = value
    .slice(0, last + 1)
    .map((source) => getSlideUrl(source, lang))
    .filter((url) => url !== null)
    .map((url) => new URL(url, document.baseURI).href);
  const query = useQuery({
    queryKey: ["view-slide", ...urls],
    queryFn: () => Promise.all(urls.map(loadText)),
    staleTime: Infinity,
    enabled: urls.length > 0,
  });
  const contents = urls.length > 0 ? query.data : NO_CONTENTS;
  const numberings = getNumberings(slideStyle);
  const numberingsKey = numberings.join(",");
  const parsed = React.useMemo(
    () => (contents ? parseSources(value, last, urls, contents, numberings)[last] : undefined),
    // `urls` and `numberings` are new arrays at each render, but they only depend on these values.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
    [contents, value, last, numberingsKey],
  );
  const slide = useStableValue(parsed);
  const source = value[last];
  const sourceUrl = source === undefined ? null : getSlideUrl(source, lang);
  const base = new URL(sourceUrl ?? "", document.baseURI).href;
  /** Relative URLs of the content (images, links) are relative to the markdown file. */
  const handleResolveUrl = React.useCallback(
    (url: string) => customResolveUrl?.(url) ?? resolveUrl(url, base),
    [customResolveUrl, base],
  );
  const scope = React.useId();
  return {
    tr,
    slide,
    isError: query.isError,
    background: slide
      ? backgroundToCss(
          slide.background.map((layer) => ({
            ...layer,
            value: customResolveUrl?.(layer.value) ?? layer.value,
          })),
        )
      : undefined,
    /** Value of the attribute `data-slide-scope` of the root element. */
    scope,
    styles: joinStyles(
      slideStyleToCss(slideStyle, scope),
      slide ? scopeStyles(slide.styles, scope) : undefined,
    ),
    resolveUrl: handleResolveUrl,
    refContent: useFitFontSize(slide),
  };
}

const NO_CONTENTS: string[] = [];

/**
 * Decks without any file to load, already parsed, with the numberings of their titles
 * (joined by commas). The previews of all the slides of a deck share the same array:
 * it is only parsed once for all of them.
 */
const inlineDecks = new WeakMap<
  SlideSource[],
  { numberings: string; deck: Array<ParsedSlide | undefined> }
>();

/**
 * Parse the slides of `value` up to `last`.
 * @param urls The URLs of the slides to load, up to `last`, and `contents` their markdown.
 * @param numberings Numbering of each level of title (see `getNumberings()`).
 * @returns The slides at the same indexes as in `value` (`undefined` for the `null` ones).
 */
function parseSources(
  value: SlideSource[],
  last: number,
  urls: string[],
  contents: string[],
  numberings: Numbering[],
): Array<ParsedSlide | undefined> {
  const key = numberings.join(",");
  const entry = urls.length === 0 ? inlineDecks.get(value) : undefined;
  const cached = entry?.numberings === key ? entry.deck : undefined;
  // The slides after `last` may have to be loaded: the cached deck stops before them.
  if (cached && cached.length > last) return cached;

  let loaded = 0;
  const files = (
    urls.length === 0 ? value.slice(0, getInlineLength(value)) : value.slice(0, last + 1)
  ).map((source): SlideFile | null => {
    if (source === null) return null;
    if (isSlideContent(source)) return { url: document.baseURI, content: source.markdown };

    const file = { url: urls[loaded], content: contents[loaded] };
    loaded++;
    return file;
  });
  const slides = parseDeck(
    files.filter((file) => file !== null),
    numberings,
  );
  let parsed = 0;
  const deck = files.map((file) => (file ? slides[parsed++] : undefined));
  if (urls.length === 0) inlineDecks.set(value, { numberings: key, deck });
  return deck;
}

/** @returns The number of slides before the first one that must be loaded. */
function getInlineLength(value: SlideSource[]): number {
  const index = value.findIndex((source) => source !== null && !isSlideContent(source));
  return index < 0 ? value.length : index;
}

/**
 * @returns The previous value as long as the new one has the same content: while a slide is edited,
 * the other ones are parsed again, but they are not rendered again if nothing has changed.
 */
function useStableValue<T>(value: T): T {
  const ref = React.useRef(value);
  if (ref.current !== value && JSON.stringify(ref.current) !== JSON.stringify(value)) {
    ref.current = value;
  }
  return ref.current;
}

/**
 * @returns The CSS rules of the pragmas `@class`, nested in the selector of the element
 * whose attribute `data-slide-scope` is `scope`, or `undefined` if there is none.
 * Caveat: the rules are not checked: a missing brace can break the following ones.
 */
function scopeStyles(styles: string[], scope: string): string | undefined {
  if (styles.length === 0) return undefined;

  return `[data-slide-scope=${JSON.stringify(scope)}] {\n${styles.join("\n")}\n}`;
}

/** @returns The non-empty CSS texts, joined, or `undefined` if there is none. */
function joinStyles(...styles: Array<string | undefined>): string | undefined {
  const defined = styles.filter((style) => style !== undefined);
  return defined.length > 0 ? defined.join("\n") : undefined;
}

async function loadText(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Unable to load "${url}": ${response.status}`);

  return response.text();
}

function resolveUrl(url: string, base: string | undefined): string | undefined {
  if (!base || /^[a-z][a-z\d+.-]*:/i.test(url) || url.startsWith("#")) return undefined;

  return new URL(url, base).href;
}

/**
 * Shrink the font of the element until its content fits without scrolling.
 * Caveat: the font is never smaller than `MIN_FONT_SIZE`: the content can still overflow,
 * and the element must then be scrollable (`overflow: auto`).
 * The size is computed again when the element is resized, when an image of the content
 * is loaded, and when `content` changes.
 * @returns The ref to give to the element.
 */
function useFitFontSize(content: unknown) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  React.useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const fit = () => {
      let size = MAX_FONT_SIZE;
      element.style.fontSize = `${size}%`;
      while (size > MIN_FONT_SIZE && overflows(element)) {
        size -= FONT_SIZE_STEP;
        element.style.fontSize = `${size}%`;
      }
    };
    fit();
    const observer = new ResizeObserver(fit);
    // Observe the border box: the padding is in `em`, so the content box changes with
    // the font size set by `fit()`, which would trigger the observer again in a loop
    // ("ResizeObserver loop completed with undelivered notifications").
    observer.observe(element, { box: "border-box" });
    // The event "load" does not bubble: it must be captured.
    element.addEventListener("load", fit, true);
    return () => {
      observer.disconnect();
      element.removeEventListener("load", fit, true);
    };
  }, [content]);
  return ref;
}

function overflows(element: HTMLElement): boolean {
  return (
    element.scrollHeight > element.clientHeight + 1 || element.scrollWidth > element.clientWidth + 1
  );
}
