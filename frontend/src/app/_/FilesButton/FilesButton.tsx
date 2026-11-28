import { IconBook, Theme, ViewFloatingButton } from "@tolokoban/ui";

import { useFilesButton } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./FilesButton.module.css";

const $ = Theme.classNames;

export interface FilesButtonProps {
  className?: string;
}

/**
 * Floating "book" button leading to the files of the class room (`#/student/[classroom]/files`).
 * It is only displayed in the student pages of a class room.
 */
export function FilesButton({ className }: FilesButtonProps) {
  const tr = useTranslation();
  const button = useFilesButton();
  if (!button.visible) return null;

  return (
    <span className={$.join(className, Styles.filesButton)} title={tr.title}>
      <ViewFloatingButton size="S" icon={IconBook} onClick={button.open} />
    </span>
  );
}
