import React from "react";

import { useRouteParamAsString } from "@/app/routes";

/**
 * The activity always starts at its first page.
 * The history entry is replaced, so that the "back" button of the browser
 * does not come back here (it would go to page 1 again).
 */
export default function Page() {
  const classroom = useRouteParamAsString("classroom");
  React.useEffect(() => {
    globalThis.location.replace(`#/student/${classroom}/activity/office/selection/multi/1`);
  }, [classroom]);
  return null;
}
