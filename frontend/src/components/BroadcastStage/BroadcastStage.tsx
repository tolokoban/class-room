import { IconFullscreen, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import { resolveImagePreviewUrl, useDeck } from "@/components/SlidePreview";
import { SlideStyle, ViewSlide } from "@/components/ViewSlide";
import { PresentationSlide } from "@/service/calls/presentation";

import { ActivityFrame } from "./ActivityFrame";
import { useFullscreenToggle } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./BroadcastStage.module.css";

const $ = Theme.classNames;

export interface BroadcastStageProps {
  className?: string;
  /** Code of the class room the presentation is broadcast to (for the activity slides). */
  classroom: string;
  slides: PresentationSlide[];
  /** Index (starting at 0) of the slide to display. */
  index: number;
  /** Styles of the whole presentation (see `ViewSlide`). */
  slideStyle?: SlideStyle;
  /** Resolution of the URLs `image:12` (see `makePresentationUrlResolver()`). Must be stable. */
  resolveUrl(this: void, url: string): string | undefined;
  /** If defined, it covers the slide (waiting for the broadcast, end of the broadcast…). */
  message?: React.ReactNode;
  /** More controls, in the toolbar, before the fullscreen button. */
  children?: React.ReactNode;
  /**
   * `floating` (default): a small translucent toolbar over the bottom right corner of the slide.
   * `sidebar`: a thin vertical bar, always visible, at the right of the slide. Its text is
   * written from top to bottom, and the items after it are grouped at the bottom.
   */
  toolbar?: "floating" | "sidebar";
  /**
   * `always` (default): the fullscreen button is always in the toolbar (it also leaves the
   * fullscreen). `windowed`: only when the page is not in fullscreen (`Escape` leaves it).
   */
  fullscreenButton?: "always" | "windowed";
}

/**
 * A slide of a broadcast presentation, filling its parent, with a toolbar
 * that can display it in fullscreen (with the toolbar, that stays usable).
 * The toolbar is floating over the slide, or in a sidebar at its right (see `toolbar`).
 * The activity slides display the real page of the activity (see `ActivityFrame`).
 */
export function BroadcastStage({
  className,
  classroom,
  slides,
  index,
  slideStyle,
  resolveUrl,
  message,
  children,
  toolbar = "floating",
  fullscreenButton = "always",
}: BroadcastStageProps) {
  const tr = useTranslation();
  const deck = useDeck(slides);
  const fullscreen = useFullscreenToggle();
  const activity = slides[index]?.activity ?? null;
  const showFullscreenButton = fullscreenButton === "always" || !fullscreen.active;
  const Toolbar = toolbar === "sidebar" ? "nav" : "footer";

  return (
    <div ref={fullscreen.ref} className={$.join(className, Styles.broadcastStage)}>
      <div className={Styles.stage}>
        {slides.length > 0 &&
          (activity === null ? (
            <ViewSlide
              value={deck}
              index={index}
              resolveUrl={resolveUrl}
              resolvePreviewUrl={resolveImagePreviewUrl}
              slideStyle={slideStyle}
            />
          ) : (
            // The key reloads the frame for another activity (and only then).
            <ActivityFrame
              key={activity}
              className={Styles.activity}
              classroom={classroom}
              code={activity}
            />
          ))}
        {message && <div className={Styles.message}>{message}</div>}
      </div>
      {(children || showFullscreenButton) && (
        <Toolbar>
          {children}
          {showFullscreenButton && (
            <ViewTooltip
              content={tr.fullscreen}
              // Small padding in the sidebar. Not `padding={undefined}`: it would remove the default.
              {...(toolbar === "sidebar" && { padding: ".125em .5em" })}
            >
              <ViewFloatingButton size="S" icon={IconFullscreen} onClick={fullscreen.toggle} />
            </ViewTooltip>
          )}
        </Toolbar>
      )}
    </div>
  );
}
