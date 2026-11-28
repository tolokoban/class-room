import React from "react";

export type TextPreviewTab = "source" | "preview";

/** The current tab of a Markdown file ("preview" by default) and its setter, for `ViewTabs`. */
export function useTextPreviewTab(): [tab: string, setTab: (tab?: string) => void] {
  const [tab, setTab] = React.useState<string>("preview" satisfies TextPreviewTab);
  return [tab, (value?: string) => setTab(value ?? "preview")];
}
