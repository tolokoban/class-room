import React from "react";

import { HELP_PAGE_OF_ROUTE } from "@/app/help/_/pages";
import { getMountedHelpPage, openHelpPage } from "@/components/HelpButton";
import { isEmbedded } from "@/utils/embedded";

import { useRouteContext } from "./routes";

/**
 * On every page, the key `F1` opens the page of the help about it in the tab `HELP`:
 * the one of the mounted `<HelpButton />`, or else the one of the route
 * (`HELP_PAGE_OF_ROUTE`). Without help for the page, the key keeps its default behaviour.
 * A component that handles `F1` itself (with `preventDefault()`) has the priority.
 * In a frame (see `isEmbedded()`), `F1` is forwarded to the parent page instead.
 */
export function useHelpKey() {
  const route = useRouteContext()?.route;
  const refRoute = React.useRef(route);
  refRoute.current = route;
  React.useEffect(() => {
    if (isEmbedded()) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "F1" || event.defaultPrevented) return;

      const route = refRoute.current;
      const page = getMountedHelpPage() ?? (route && HELP_PAGE_OF_ROUTE[route]);
      if (!page) return;

      event.preventDefault();
      openHelpPage(page);
    };
    globalThis.addEventListener("keydown", handleKeyDown);
    return () => globalThis.removeEventListener("keydown", handleKeyDown);
  }, []);
}
