/** Names of the tabs of a class, as they appear in the URL. */
export const TAB_NAMES = ["overview", "activity", "productions", "students", "notes"] as const;

export type TabName = (typeof TAB_NAMES)[number];

export const DEFAULT_TAB: TabName = "overview";

/** @returns `true` if `data` is the name of a tab. */
export function isTabName(data: unknown): data is TabName {
  return TAB_NAMES.some((name) => name === data);
}
