/**
 * Pages of the help (route `#/help/[page]`). Each one is a markdown file per language:
 * `public/help/{lang}/{page}.md`. When a language is missing, the French one is displayed.
 * Their titles are in `HelpView/translation`.
 */
export const HELP_SECTIONS = {
  presentations: [
    "presentations",
    "presentation-editor",
    "presentation-markdown",
    "presentation-layout",
    "presentation-styles",
    "presentation-broadcast",
  ],
} as const;

export type HelpSection = keyof typeof HELP_SECTIONS;

/** `index` is the home page of the help (route `#/help`). */
export type HelpPageId = "index" | (typeof HELP_SECTIONS)[HelpSection][number];

const HELP_PAGES: readonly string[] = ["index", ...Object.values(HELP_SECTIONS).flat()];

export function isHelpPageId(value: string): value is HelpPageId {
  return HELP_PAGES.includes(value);
}

/** Language of the reference version of every page. */
export const HELP_DEFAULT_LANGUAGE = "fr";
