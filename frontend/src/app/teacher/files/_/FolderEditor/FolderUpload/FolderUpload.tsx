import { IconImport, Theme } from "@tolokoban/ui";

import { UiInputFile } from "@/components/UiInputFile";

import { UploadProgress, useFileUploader } from "../../UploadProgress";
import { useTranslation } from "./translation";

import Styles from "./FolderUpload.module.css";

const $ = Theme.classNames;

export interface FolderUploadProps {
  className?: string;
  folderId: number;
}

/**
 * Upload files in a folder, by chunks, with a progress bar and the estimated remaining time.
 */
export function FolderUpload({ className, folderId }: FolderUploadProps) {
  const tr = useTranslation();
  const uploader = useFileUploader();

  return (
    <div className={$.join(className, Styles.folderUpload)}>
      {uploader.progress && <UploadProgress progress={uploader.progress} />}
      <UiInputFile
        multiple
        icon={IconImport}
        enabled={uploader.progress === null}
        waiting={uploader.progress !== null}
        onLoad={(files) => void uploader.upload({ folderId }, files)}
      >
        {tr.add}
      </UiInputFile>
    </div>
  );
}
