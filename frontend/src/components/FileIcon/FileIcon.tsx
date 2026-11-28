import { Theme } from "@tolokoban/ui";

import { FileKind } from "@/utils/library";

import Styles from "./FileIcon.module.css";

const $ = Theme.classNames;

export interface FileIconProps {
  className?: string;
  /** A folder (opened or not), or the kind of a file (see `getFileKind()`). */
  kind: FileKind | "folder" | "folder-open";
}

/**
 * Icon of a file explorer: a yellow folder, or a page whose color depends on the kind of file.
 */
export function FileIcon({ className, kind }: FileIconProps) {
  if (kind === "folder" || kind === "folder-open") {
    return (
      <svg className={$.join(className, Styles.fileIcon, Styles.folder)} viewBox="0 0 24 24">
        <path
          className={Styles.back}
          d="M2 5a1 1 0 0 1 1-1h6l2 2h10a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"
        />
        {kind === "folder" ? (
          <path className={Styles.front} d="M2 9h20v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />
        ) : (
          <path className={Styles.front} d="M5 10h18l-3 9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />
        )}
      </svg>
    );
  }

  return (
    <svg className={$.join(className, Styles.fileIcon, Styles[kind])} viewBox="0 0 24 24">
      <path
        className={Styles.page}
        d="M5 2h9l5 5v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z"
      />
      <path className={Styles.corner} d="M14 2v5h5" />
      <rect className={Styles.band} x="4" y="12" width="15" height="6" />
    </svg>
  );
}
