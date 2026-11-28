import React from "react";

import { useHumanSize } from "@/components/HumanSize";
import { Notif } from "@/components/Notification";
import { FILE_MAX_SIZE, FileUploadNew, FileUploadReplace } from "@/service/calls/file";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { useServiceFileUpload } from "@/service/hooks/file";

import { useTranslation } from "./translation";

/** The estimated remaining time is not displayed before this part of the file is sent. */
const ETA_MIN_PROGRESS = 0.02;

export interface UploadProgressState {
  /** Name of the file being uploaded. */
  name: string;
  /** Position in the list of files being uploaded (starting at 1), and its length. */
  rank: number;
  count: number;
  /** Between 0 and 1. */
  value: number;
  /** Estimated remaining time in seconds, or `null` if it is too early to know. */
  eta: number | null;
}

/**
 * Upload files one after the other with `API.file.upload()`, tracking the progress
 * (and the estimated remaining time) of the current one.
 * A file larger than `FILE_MAX_SIZE` is refused before sending anything.
 * Errors are notified with the name of the file.
 */
export function useFileUploader() {
  const tr = useTranslation();
  const formatSize = useHumanSize();
  const translateError = useApiErrorTranslator();
  const service = useServiceFileUpload();
  const [progress, setProgress] = React.useState<UploadProgressState | null>(null);

  /**
   * @param target `{ folderId }` to add the files, `{ fileId }` to replace one file.
   * @returns The number of files uploaded (errors are already notified).
   */
  const upload = async (target: FileUploadNew | FileUploadReplace, files: File[]) => {
    let success = 0;
    for (const [position, file] of files.entries()) {
      if (file.size > FILE_MAX_SIZE) {
        Notif.error(tr.tooLarge$(file.name, formatSize(FILE_MAX_SIZE)));
        continue;
      }
      const base = { name: file.name, rank: position + 1, count: files.length };
      const start = Date.now();
      setProgress({ ...base, value: 0, eta: null });
      try {
        const onProgress = (value: number) =>
          setProgress({ ...base, value, eta: computeEta(start, value) });
        await service.mutate({ ...target, file, onProgress });
        success++;
      } catch (error) {
        Notif.error(tr.failed$(file.name, translateError(error).message));
      }
    }
    setProgress(null);
    return success;
  };

  return { progress, upload };
}

/**
 * @returns The estimated remaining time (in seconds) of a transfer started at `start` (ms),
 * or `null` if it is too early to know.
 */
function computeEta(start: number, progress: number): number | null {
  if (progress < ETA_MIN_PROGRESS) return null;

  const elapsed = (Date.now() - start) / 1000;
  return Math.max(0, Math.round((elapsed * (1 - progress)) / progress));
}

/**
 * @returns A function giving the text displayed next to the name of the file being uploaded:
 * its rank, the percentage, and the estimated remaining time.
 */
export function useFormatEta(): (progress: UploadProgressState) => string {
  const tr = useTranslation();
  return ({ rank, count, value, eta }) => {
    const percent = `${Math.round(100 * value)} %`;
    const prefix = count > 1 ? `${tr.rank$(String(rank), String(count))} · ${percent}` : percent;
    if (eta === null) return prefix;

    const time =
      eta < 60
        ? tr.seconds$(String(eta))
        : tr.minutes$(String(Math.floor(eta / 60)), String(eta % 60));
    return `${prefix} · ${tr.eta$(time)}`;
  };
}
