import React from "react";

/**
 * @returns A ref to give to a `<video>` element, whose `srcObject` follows `stream`.
 * (`srcObject` cannot be set as a React attribute.)
 */
export function useVideoStream(stream: MediaStream | null) {
  const ref = React.useRef<HTMLVideoElement | null>(null);
  React.useEffect(() => {
    const video = ref.current;
    if (!video) return;

    video.srcObject = stream;
  }, [stream]);
  return ref;
}
