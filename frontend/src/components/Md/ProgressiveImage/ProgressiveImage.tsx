import { Theme } from "@tolokoban/ui";
import React from "react";

import { useImageLoaded } from "./hooks";

import Styles from "./ProgressiveImage.module.css";

const $ = Theme.classNames;

export interface ProgressiveImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  className?: string;
  /** URL of the full image. */
  src?: string;
  /** URL of a small preview of the image, displayed until the full image is loaded. */
  preview: string;
}

/**
 * An image that displays its preview while it is loading, then fades to the full image
 * (in 100 ms) as soon as it is loaded.
 * Caveat: the preview is only visible once the browser knows the dimensions of the full
 * image, which are the dimensions of this element.
 */
export function ProgressiveImage({
  className,
  src,
  preview,
  alt,
  ...props
}: ProgressiveImageProps) {
  const { loaded, handleLoad } = useImageLoaded(src);

  return (
    <span className={$.join(className, Styles.progressiveImage)} data-loaded={loaded}>
      <img {...props} src={src} alt={alt} onLoad={handleLoad} />
      <img src={preview} alt="" aria-hidden />
    </span>
  );
}
