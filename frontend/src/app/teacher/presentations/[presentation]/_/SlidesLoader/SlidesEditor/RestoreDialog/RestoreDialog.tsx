import { Theme, ViewDialog } from "@tolokoban/ui";

import { useTranslation } from "./translation";

import Styles from "./RestoreDialog.module.css";

const $ = Theme.classNames;

export interface RestoreDialogProps {
  className?: string;
  /** Keep the current slides, and forget the ones that could not be saved. */
  onKeep(this: void): void;
  onRestore(this: void): void;
}

/**
 * Ask what to do with slides that could not be saved, when they have been changed since then.
 * Caveat: don't replace it with `useConfirm()`. The dialog opens with the editor, before the
 * translations are loaded: only a component is updated when they are.
 */
export function RestoreDialog({ className, onKeep, onRestore }: RestoreDialogProps) {
  const tr = useTranslation();

  return (
    <ViewDialog
      className={$.join(className)}
      title={tr.title}
      buttonCancel={{ children: tr.keep, onClick: onKeep }}
      buttonValidate={{ children: tr.restore, onClick: onRestore }}
    >
      <p className={Styles.restoreDialog}>{tr.message}</p>
    </ViewDialog>
  );
}
