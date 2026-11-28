import { Theme, ViewSpinner } from "@tolokoban/ui";

import { FileKind } from "@/utils/library";

import { usePdfUrl } from "./hooks";

import Styles from "./MediaPreview.module.css";

const $ = Theme.classNames;

export interface MediaPreviewProps {
  className?: string;
  /** "pdf", "image", "video" or "audio". */
  kind: FileKind;
  url: string;
  name: string;
}

/**
 * Preview of a PDF, an image, a video or an audio file.
 */
export function MediaPreview({ className, kind, url, name }: MediaPreviewProps) {
  const pdfUrl = usePdfUrl(url, kind === "pdf");
  const classes = $.join(className, Styles.mediaPreview);

  if (kind === "image") return <img className={classes} src={url} alt={name} />;
  if (kind === "video") return <video className={classes} src={url} controls />;
  if (kind === "audio") return <audio className={classes} src={url} controls />;
  if (!pdfUrl) return <ViewSpinner />;

  return <iframe className={$.join(classes, Styles.pdf)} src={pdfUrl} title={name} />;
}
