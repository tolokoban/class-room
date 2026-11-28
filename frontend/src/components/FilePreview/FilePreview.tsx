import { Theme } from "@tolokoban/ui";

import { ClassroomReader } from "@/service/calls/file";
import { TreeIndex, TreeSelection } from "@/utils/library";

import { FilePanel } from "./FilePanel";
import { FolderPanel } from "./FolderPanel";
import { useTranslation } from "./translation";

import Styles from "./FilePreview.module.css";

const $ = Theme.classNames;

export interface FilePreviewProps {
  className?: string;
  index: TreeIndex;
  selection: TreeSelection;
  /** Needed for a student (see `getFileUrl()`). */
  reader?: ClassroomReader;
}

/**
 * Right column of a file explorer: the preview of the selected file,
 * or the download of the selected folder as a ZIP file.
 */
export function FilePreview({ className, index, selection, reader }: FilePreviewProps) {
  const tr = useTranslation();
  const folder = selection?.type === "folder" ? index.folders.get(selection.id) : undefined;
  const file = selection?.type === "file" ? index.files.get(selection.id) : undefined;

  return (
    <div className={$.join(className, Styles.filePreview)}>
      {folder && <FolderPanel index={index} folder={folder} reader={reader} />}
      {/* The key resets the loaded content when another file is selected. */}
      {file && <FilePanel key={file.id} file={file} reader={reader} />}
      {!folder && !file && <p className={Styles.empty}>{tr.empty}</p>}
    </div>
  );
}
