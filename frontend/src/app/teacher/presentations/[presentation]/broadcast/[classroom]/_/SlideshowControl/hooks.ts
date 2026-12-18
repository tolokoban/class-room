import React from "react";

import { Notif } from "@/components/Notification";
import { useOwnImageUrlResolver } from "@/components/SlidePreview";
import {
  makePresentationActivityCode,
  parsePresentationActivityCode,
} from "@/service/calls/presentation";
import { useServiceActivityCurrent, useServiceActivityCurrentSet } from "@/service/hooks/activity";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { useServicePresentationSlides } from "@/service/hooks/presentation";
import { useKeyboardNavigation } from "@/utils/keyboard-navigation";

/** Delay between two checks that the broadcast is still going on. */
const POLLING_INTERVAL_MS = 2000;

/**
 * - `waiting`: the current activity of the class room is not this presentation (yet).
 * - `live`: the students follow the slides of this tab.
 * - `ended`: the teacher has stopped the broadcast (or changed the current activity).
 */
export type SlideshowPhase = "waiting" | "live" | "ended";

/**
 * Control of the slideshow broadcast to a class room: the arrows and space change the slide,
 * and the new page is sent to the backend (`presentation/{id}/{page}`, see
 * `makePresentationActivityCode()`), where the students read it.
 * When the broadcast starts (or this tab is opened again during the broadcast),
 * the slide is the one of the current activity.
 * The disabled slides are skipped: the pages are the positions among the enabled slides,
 * like in the slides sent to the students (see `presentation/broadcast`).
 */
export function useSlideshowControl(presentationId: number, classroom: string) {
  const slides = useServicePresentationSlides(presentationId);
  const current = useServiceActivityCurrent(classroom, POLLING_INTERVAL_MS);
  const played = React.useMemo(
    () => slides.data && { ...slides.data, slides: slides.data.slides.filter((s) => s.enabled) },
    [slides.data],
  );
  const count = played?.slides.length ?? 0;
  const [phase, setPhase] = React.useState<SlideshowPhase>("waiting");
  const [index, setIndex] = React.useState(0);
  const sendPage = usePageSender(presentationId, classroom);
  const broadcast = parsePresentationActivityCode(current.data);
  const isLive = broadcast?.presentationId === presentationId;
  // Adjust the state to the polled activity during the render (no effect needed).
  if (isLive && phase !== "live") {
    setPhase("live");
    setIndex(broadcast.page - 1);
  } else if (!isLive && phase === "live" && current.data !== undefined) {
    setPhase("ended");
  }
  const go = (delta: number) => {
    const next = Math.max(0, Math.min(index + delta, count - 1));
    if (phase !== "live" || next === index) return;

    setIndex(next);
    sendPage(next + 1);
  };
  useKeyboardNavigation(phase === "live", go);

  return {
    phase,
    /** Index of the displayed slide, always in the bounds of the deck. */
    index: Math.max(0, Math.min(index, count - 1)),
    count,
    /** Only the enabled slides. */
    slides: played,
    isLoading: slides.isLoading,
    error: slides.error,
    resolveUrl: useOwnImageUrlResolver(),
    previous: () => go(-1),
    next: () => go(+1),
  };
}

/**
 * @returns A function that sends the current page of the broadcast to the backend.
 * The requests are sent one after the other, and the pages asked meanwhile are skipped
 * but the last one: the backend always ends up with the last page, even if the teacher
 * changes the slide faster than the network.
 */
function usePageSender(presentationId: number, classroom: string) {
  const currentSet = useServiceActivityCurrentSet();
  const translateError = useApiErrorTranslator();
  const refWanted = React.useRef<number | null>(null);
  const refSending = React.useRef(false);
  return (page: number) => {
    refWanted.current = page;
    if (refSending.current) return;

    refSending.current = true;
    const loop = async () => {
      while (refWanted.current !== null) {
        const activityCode = makePresentationActivityCode(presentationId, refWanted.current);
        refWanted.current = null;
        await currentSet.mutate({ classroomCode: classroom, activityCode });
      }
    };
    loop()
      .catch((error: unknown) => Notif.error(translateError(error)))
      .finally(() => {
        refSending.current = false;
      });
  };
}
