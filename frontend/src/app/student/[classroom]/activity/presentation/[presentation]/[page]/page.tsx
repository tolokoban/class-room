import { ViewSpinner } from "@tolokoban/ui";

import { BroadcastStage } from "@/components/BroadcastStage";

import { usePresentationStudentPage } from "./hooks";

import Styles from "./page.module.css";

/**
 * Slideshow broadcast by the teacher (current activity `presentation/{id}/{page}`):
 * the student sees the slide chosen by the teacher, and can display it in fullscreen
 * (the button disappears in fullscreen: `Escape` leaves it).
 */
export default function Page() {
  const page = usePresentationStudentPage();
  const message = page.isLoading ? <ViewSpinner /> : page.error?.message;

  return (
    <div className={Styles.page}>
      <BroadcastStage
        classroom={page.classroom}
        slides={page.data?.slides ?? []}
        slideStyle={page.data?.style}
        index={page.index}
        resolveUrl={page.resolveUrl}
        message={message}
        fullscreenButton="windowed"
      />
    </div>
  );
}
