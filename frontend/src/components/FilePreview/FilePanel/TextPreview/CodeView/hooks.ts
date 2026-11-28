import hljs from "highlight.js/lib/common";
import React from "react";

/**
 * @returns The HTML of the highlighted code, or `null` if there is no language,
 * or if `highlight.js` does not know it.
 */
export function useHighlightedCode(code: string, language: string | undefined): string | null {
  return React.useMemo(() => {
    if (!language || !hljs.getLanguage(language)) return null;

    try {
      return hljs.highlight(code, { language, ignoreIllegals: true }).value;
    } catch (error) {
      console.error(`Unable to highlight the code as "${language}":`, error);
      return null;
    }
  }, [code, language]);
}
