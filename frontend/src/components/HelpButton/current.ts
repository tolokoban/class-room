import React from "react";

import type { HelpPageId } from "@/app/help/_/pages";
import { gotoTarget } from "@/app/routes";

/** Name of the tab of the help: all the help pages are opened in the same tab. */
const HELP_TARGET = "HELP";

/** Pages of the mounted `<HelpButton />`, the last mounted one at the end. */
const mountedPages: HelpPageId[] = [];

/** Open a page of the help in the tab `HELP`. */
export function openHelpPage(page: HelpPageId) {
  gotoTarget(HELP_TARGET, "/help/[page]", page);
}

/** Page of the last mounted `<HelpButton />`, if any: the one opened by `F1`. */
export function getMountedHelpPage(): HelpPageId | undefined {
  return mountedPages[mountedPages.length - 1];
}

/** Make `page` the page opened by `F1` as long as the component is mounted. */
export function useMountedHelpPage(page: HelpPageId) {
  React.useEffect(() => {
    mountedPages.push(page);
    return () => {
      const index = mountedPages.lastIndexOf(page);
      if (index !== -1) mountedPages.splice(index, 1);
    };
  }, [page]);
}
