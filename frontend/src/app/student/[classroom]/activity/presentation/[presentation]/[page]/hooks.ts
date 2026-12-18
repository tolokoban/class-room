import React from "react";

import { useRouteParamAsInt, useRouteParamAsString } from "@/app/routes";
import { makePresentationUrlResolver } from "@/service/calls/presentation";
import { useServicePresentationBroadcast } from "@/service/hooks/presentation";

/**
 * The slide of the presentation broadcast by the teacher. The page is the one of the route:
 * the watcher of the current activity (`ActivityWatcher`) changes it when the teacher
 * changes the slide.
 */
export function usePresentationStudentPage() {
  const classroom = useRouteParamAsString("classroom");
  const presentationId = useRouteParamAsInt("presentation");
  const page = useRouteParamAsInt("page", 1);
  const broadcast = useServicePresentationBroadcast(classroom, presentationId);
  // The images can only be read through the class room (see `presentation/image-get`).
  const resolveUrl = React.useMemo(() => makePresentationUrlResolver(classroom), [classroom]);
  // The teacher has just switched to another presentation: the watcher will follow.
  const data = broadcast.data?.presentationId === presentationId ? broadcast.data : undefined;
  const count = data?.slides.length ?? 0;

  return {
    classroom,
    isLoading: broadcast.isLoading || (!data && !broadcast.error),
    error: broadcast.error,
    data,
    /** Index (starting at 0) of the slide to display. */
    index: Math.max(0, Math.min(page - 1, count - 1)),
    resolveUrl,
  };
}
