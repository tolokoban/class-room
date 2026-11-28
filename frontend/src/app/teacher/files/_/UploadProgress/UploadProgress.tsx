import { Theme, ViewProgress } from "@tolokoban/ui";

import { UploadProgressState, useFormatEta } from "./hooks";

import Styles from "./UploadProgress.module.css";

const $ = Theme.classNames;

export interface UploadProgressProps {
  className?: string;
  progress: UploadProgressState;
}

/**
 * Progress bar of a file being uploaded (see `useFileUploader()`), with the estimated remaining time.
 */
export function UploadProgress({ className, progress }: UploadProgressProps) {
  const formatEta = useFormatEta();

  return (
    <div className={$.join(className, Styles.uploadProgress)}>
      <div>
        <span>{progress.name}</span>
        <small>{formatEta(progress)}</small>
      </div>
      <ViewProgress value={Math.round(100 * progress.value)} />
    </div>
  );
}
