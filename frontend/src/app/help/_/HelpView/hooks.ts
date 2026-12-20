import { useQuery } from "@tanstack/react-query";
import { useLangValue } from "@tolokoban/react-state";

import { HELP_DEFAULT_LANGUAGE, isHelpPageId } from "../pages";

/**
 * @returns The markdown of the help page `page` in the current language (or in French if it is
 * not translated yet).
 */
export function useHelpPage(page: string) {
  const lang = useLangValue();
  const notFound = !isHelpPageId(page);
  const query = useQuery({
    queryKey: ["help", lang, page],
    queryFn: () => loadHelpPage(page, lang),
    staleTime: Infinity,
    enabled: !notFound,
  });

  return {
    isLoading: query.isLoading,
    error: notFound || query.isError,
    notFound,
    markdown: query.data,
  };
}

async function loadHelpPage(page: string, lang: string): Promise<string> {
  const translated = await loadMarkdown(page, lang);
  if (translated !== null) return translated;

  const reference = await loadMarkdown(page, HELP_DEFAULT_LANGUAGE);
  if (reference === null) throw new Error(`Help page not found: ${page}`);

  return reference;
}

/**
 * @returns The markdown of a page in a language, or `null` if it does not exist.
 * The development server answers `index.html` for a missing file: it is not markdown.
 */
async function loadMarkdown(page: string, lang: string): Promise<string | null> {
  const response = await fetch(new URL(`help/${lang}/${page}.md`, document.baseURI));
  if (!response.ok || response.headers.get("content-type")?.includes("text/html")) return null;

  return response.text();
}
