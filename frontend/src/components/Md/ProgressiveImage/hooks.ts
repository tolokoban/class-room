import React from "react";

/**
 * Follow the loading of an image that changes with `src`.
 * @returns `loaded` is `true` as soon as the image `src` is fully loaded (it stays `false`
 * if it can't be loaded), and `handleLoad` must be given to the `onLoad` of the `<img>`.
 */
export function useImageLoaded(src: string | undefined) {
  const [loadedSrc, setLoadedSrc] = React.useState<string | undefined>(undefined);
  return {
    loaded: src !== undefined && loadedSrc === src,
    handleLoad: () => setLoadedSrc(src),
  };
}
