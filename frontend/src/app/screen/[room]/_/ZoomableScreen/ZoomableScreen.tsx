import { Theme } from "@tolokoban/ui";

import { ScreenVideo } from "@/components/ScreenVideo";

import { useZoom } from "./hooks";

import Styles from "./ZoomableScreen.module.css";

const $ = Theme.classNames;

export interface ZoomableScreenProps {
  className?: string;
  /** The screen sharing to display. */
  stream: MediaStream | null;
}

/**
 * Displays a screen sharing that fits the available space.
 * A click zooms by 2, keeping the clicked point under the cursor.
 * Once zoomed, the view can be panned by dragging, and a click goes back to the fit view.
 */
export function ZoomableScreen({ className, stream }: ZoomableScreenProps) {
  const zoom = useZoom();
  return (
    <div
      ref={zoom.ref}
      className={$.join(
        className,
        Styles.zoomableScreen,
        zoom.zoomed && Styles.zoomed,
        zoom.dragging && Styles.dragging,
      )}
      {...zoom.handlers}
    >
      <ScreenVideo stream={stream} style={zoom.style} />
    </div>
  );
}
