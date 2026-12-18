import { Theme, ViewSpinner } from "@tolokoban/ui";

import { BroadcastStage } from "@/components/BroadcastStage";

import { useSlideshowControl } from "./hooks";
import { PhaseMessage } from "./PhaseMessage";
import { SlideshowNav } from "./SlideshowNav";

import Styles from "./SlideshowControl.module.css";

const $ = Theme.classNames;

export interface SlideshowControlProps {
  className?: string;
  presentationId: number;
  /** Code of the class room the slideshow is broadcast to. */
  classroom: string;
}

/**
 * The slides of a presentation broadcast to a class room, filling the whole tab.
 * The teacher changes the slide with the keyboard (or the sidebar at the right), and the students follow.
 * The sidebar can also stop the broadcast.
 */
export function SlideshowControl({ className, presentationId, classroom }: SlideshowControlProps) {
  const control = useSlideshowControl(presentationId, classroom);
  const message = control.isLoading ? <ViewSpinner /> : control.error?.message;

  return (
    <div className={$.join(className, Styles.slideshowControl)}>
      <BroadcastStage
        classroom={classroom}
        slides={control.slides?.slides ?? []}
        slideStyle={control.slides?.style}
        index={control.index}
        resolveUrl={control.resolveUrl}
        toolbar="sidebar"
        message={
          message ?? (control.phase === "live" ? null : <PhaseMessage phase={control.phase} />)
        }
      >
        <SlideshowNav
          classroom={classroom}
          isLive={control.phase === "live"}
          index={control.index}
          count={control.count}
          onPrevious={control.previous}
          onNext={control.next}
        />
      </BroadcastStage>
    </div>
  );
}
