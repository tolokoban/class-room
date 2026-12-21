import { IconDelete, IconMove, Theme, ViewDialog } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useTranslation } from "./translation";

import Styles from "./DeleteDialog.module.css";

const $ = Theme.classNames;

export interface DeleteDialogProps {
  className?: string;
  /** Name of the folder to delete. */
  name: string;
  /** Number of sub-folders, at any depth. */
  folderCount: number;
  /** Number of presentations, at any depth. */
  presentationCount: number;
  /** Name of the parent folder, or `null` for the root. */
  parentName: string | null;
  onCancel(this: void): void;
  /** @param keepContent `true` to move the content to the parent folder. */
  onDelete(this: void, keepContent: boolean): void;
}

/** Ask what to do with the content of a folder before deleting it. */
export function DeleteDialog({
  className,
  name,
  folderCount,
  presentationCount,
  parentName,
  onCancel,
  onDelete,
}: DeleteDialogProps) {
  const tr = useTranslation();

  return (
    <ViewDialog
      className={$.join(className)}
      title={tr.title$(name)}
      buttonCancel={{ children: tr.cancel, onClick: onCancel }}
    >
      <div className={Styles.deleteDialog}>
        <p>{tr.content$(String(presentationCount), String(folderCount))}</p>
        <UiButton icon={IconMove} onClick={() => onDelete(true)}>
          {parentName === null ? tr.keepInRoot : tr.keepInParent$(parentName)}
        </UiButton>
        <UiButton icon={IconDelete} color="error" onClick={() => onDelete(false)}>
          {tr.deleteAll}
        </UiButton>
      </div>
    </ViewDialog>
  );
}
