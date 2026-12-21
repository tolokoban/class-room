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
import { type SlidePlane } from "./planes";
import {
  getNumberings,
  isSlideCentered,
  type Numbering,
  resolveCssImageUrls,
  resolveSlideStyle,
  type SlideStyle,
  slideStyleToCss,
} from "./style";
import { applyPlanesTemplates, applyTemplates, makeTemplateContext } from "./template";
import { useTranslation } from "./translation";
import { getSlideVariables } from "./variables";

/**
 * Load the slides from the first one to the one at `index` (the previous slides
 * give the numbers of the titles and the background), and parse them.
 * The markdown files are only loaded once.
 * The templates `${…}` of the markdown of the slide and of its planes are replaced with the
 * variables of the slide (see `template.ts`).
 * @param customResolveUrl Called first to resolve the URLs of the images and links. It should
 * be stable: the slide is rendered again when it changes.
 * @param slideStyle Style of the titles of the deck (numbering, fonts…). Its layers apply
 * according to the tags of the slide (see `SlideContent.tags`).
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
  const variables = getSlideVariables(value, last);
  const context = React.useMemo(() => makeTemplateContext(variables), [variables]);
  const slide = useStableValue(parsed);
  const source = value[last];
  const tags = source && isSlideContent(source) ? source.tags : undefined;
  const sourceUrl = source === undefined ? null : getSlideUrl(source, lang);
  const base = new URL(sourceUrl ?? "", document.baseURI).href;
  /** Relative URLs of the content (images, links) are relative to the markdown file. */
  const handleResolveUrl = React.useCallback(
    (url: string) => customResolveUrl?.(url) ?? resolveUrl(url, base),
    [customResolveUrl, base],
  );
  const scope = React.useId();
  const resolvedStyle = resolveSlideStyle(slideStyle, tags ?? NO_TAGS);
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
    /** CSS variables of the slide (`--slide-index`…, see `variables.ts`), for its root element. */
    variables,
    styles: resolveStylesUrls(
      joinStyles(
        slideStyleToCss(resolvedStyle, scope),
        slide ? scopeStyles(slide.styles, scope) : undefined,
      ),
      customResolveUrl,
    ),
    resolveUrl: handleResolveUrl,
    /** `false` if the content must not be centered vertically (see `HeadingsStyle.centered`). */
    centered: isSlideCentered(resolvedStyle),
    /** The backgrounds and the overlays of the styles of the slide. */
    planes: {
      backgrounds: applyPlanesTemplates(resolvedStyle?.backgrounds ?? NO_PLANES, context),
      overlays: applyPlanesTemplates(resolvedStyle?.overlays ?? NO_PLANES, context),
    },
  };
}

const NO_CONTENTS: string[] = [];
const NO_TAGS: string[] = [];
const NO_PLANES: SlidePlane[] = [];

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
  ).map((source, index): SlideFile | null => {
    if (source === null) return null;
    // The templates `${…}` are replaced before the parsing, with the variables of each slide.
    const context = makeTemplateContext(getSlideVariables(value, index));
    if (isSlideContent(source)) {
      if (source.markdown === null) return null;

      return {
        url: document.baseURI,
        content: applyTemplates(source.markdown, context),
        disabled: source.disabled,
      };
    }

    const file = { url: urls[loaded], content: applyTemplates(contents[loaded], context) };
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

/** @returns The CSS with the real URLs of the images `url(image:12)`, or `undefined` if none. */
function resolveStylesUrls(
  styles: string | undefined,
  resolve: ((url: string) => string | undefined) | undefined,
): string | undefined {
  return styles === undefined ? undefined : resolveCssImageUrls(styles, resolve);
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
