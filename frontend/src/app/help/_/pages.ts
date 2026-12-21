import type { RoutePath } from "@/app/types";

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

/**
 * Page of the help opened by the key `F1` on each route (see `useHelpKey()`).
 * A mounted `<HelpButton />` has the priority: its page is more precise
 * (the tab of the slides editor, for instance).
 * A route without help is not listed: `F1` does nothing there.
 */
export const HELP_PAGE_OF_ROUTE: Partial<Record<RoutePath, HelpPageId>> = {
  "/teacher/presentations": "presentations",
  "/teacher/presentations/[presentation]": "presentation-editor",
  "/teacher/presentations/[presentation]/broadcast": "presentation-broadcast",
  "/teacher/presentations/[presentation]/broadcast/[classroom]": "presentation-broadcast",
};

/** Language of the reference version of every page. */
export const HELP_DEFAULT_LANGUAGE = "fr";
