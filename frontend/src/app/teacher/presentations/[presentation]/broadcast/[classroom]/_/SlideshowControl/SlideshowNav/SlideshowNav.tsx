import {
  IconArrowLeft,
  IconArrowRight,
  IconLogout,
  ViewFloatingButton,
  ViewTooltip,
} from "@tolokoban/ui";

import { useBroadcastStopper } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./SlideshowNav.module.css";

/** Small padding of the tooltips (the default one is too big for these short texts). */
const TOOLTIP_PADDING = ".125em .5em";

export interface SlideshowNavProps {
  /** Code of the class room the slideshow is broadcast to. */
  classroom: string;
  /** `true` while the students follow the slides. */
  isLive: boolean;
  /** Index (starting at 0) of the displayed slide. */
  index: number;
  count: number;
  onPrevious(this: void): void;
  onNext(this: void): void;
}

/**
 * Content of the sidebar of the broadcast (see `BroadcastStage`): the button that stops it,
 * the status (written from top to bottom), and the buttons that change the slide.
 * It is a fragment: its items are laid out by the sidebar.
 */
export function SlideshowNav({
  classroom,
  isLive,
  index,
  count,
  onPrevious,
  onNext,
}: SlideshowNavProps) {
  const tr = useTranslation();
  const stop = useBroadcastStopper(classroom);

  return (
    <>
      <ViewTooltip content={tr.stop} padding={TOOLTIP_PADDING}>
        <ViewFloatingButton
          size="S"
          icon={IconLogout}
          enabled={isLive}
          onClick={() => void stop()}
        />
      </ViewTooltip>
      <span className={Styles.status}>
        {tr.live$(classroom)} — {index + 1} / {count}
      </span>
      <ViewTooltip content={tr.previous} padding={TOOLTIP_PADDING}>
        <ViewFloatingButton
          size="S"
          icon={IconArrowLeft}
          enabled={isLive && index > 0}
          onClick={onPrevious}
        />
      </ViewTooltip>
      <ViewTooltip content={tr.next} padding={TOOLTIP_PADDING}>
        <ViewFloatingButton
          size="S"
          icon={IconArrowRight}
          enabled={isLive && index < count - 1}
          onClick={onNext}
        />
      </ViewTooltip>
    </>
  );
}
