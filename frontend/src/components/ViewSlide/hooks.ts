import { useQuery } from "@tanstack/react-query";
import { useLangValue } from "@tolokoban/react-state";
import React from "react";

import { backgroundToCss, getSlideUrl, parseDeck, type SlideSource } from "./deck";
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
 */
export function useViewSlide(value: SlideSource[], index: number) {
  const tr = useTranslation();
  const lang = useLangValue();
  const last = Math.max(0, Math.min(index, value.length - 1));
  const urls = value
    .slice(0, last + 1)
    .map((source) => new URL(getSlideUrl(source, lang), document.baseURI).href);
  const query = useQuery({
    queryKey: ["view-slide", ...urls],
    queryFn: () => Promise.all(urls.map(loadText)),
    staleTime: Infinity,
  });
  const contents = query.data;
  const scope = React.useId();
  const slide = React.useMemo(
    () =>
      contents
        ? parseDeck(contents.map((content, i) => ({ url: urls[i], content })))[last]
        : undefined,
    // `urls` is a new array at each render, but it only depends on these values.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
    [contents, last],
  );
  return {
    tr,
    slide,
    isError: query.isError,
    background: slide ? backgroundToCss(slide.background) : undefined,
    /** Value of the attribute `data-slide-scope` of the root element. */
    scope,
    styles: slide ? scopeStyles(slide.styles, scope) : undefined,
    /** Relative URLs of the content (images, links) are relative to the markdown file. */
    resolveUrl: (url: string) => resolveUrl(url, urls[last]),
    refContent: useFitFontSize(slide),
  };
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
