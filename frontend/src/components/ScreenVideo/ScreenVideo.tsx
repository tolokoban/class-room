import { Theme } from "@tolokoban/ui";

import { useVideoStream } from "./hooks";

import Styles from "./ScreenVideo.module.css";

const $ = Theme.classNames;

export interface ScreenVideoProps {
  className?: string;
  /** The stream to display (a screen sharing). Nothing is displayed if `null`. */
  stream: MediaStream | null;
  style?: React.CSSProperties;
  onClick?(): void;
}

/**
 * Displays a video stream (without sound) as large as possible, keeping its aspect ratio.
 */
export function ScreenVideo({ className, stream, style, onClick }: ScreenVideoProps) {
  const ref = useVideoStream(stream);
  return (
    <video
      ref={ref}
      className={$.join(className, Styles.screenVideo)}
      style={style}
      autoPlay
      muted
      playsInline
      onClick={onClick}
    />
  );
}
