import { Theme, ViewButton, ViewDialog } from "@tolokoban/ui";

import { useActivateDialog } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./ActivateDialog.module.css";

const $ = Theme.classNames;

export interface ActivateDialogProps {
  className?: string;
  /** Code of the class room. */
  classroom: string;
  /** Code of the activity, like `"AI/eliza"`. */
  activity: string;
  title: string;
  /** The teacher wants this activity to be the current one. */
  onConfirm(this: void): void;
  onClose(this: void): void;
}

/**
 * Ask the teacher to confirm that an activity must become the current one.
 * They can also look at this activity (or at the results) before.
 */
export function ActivateDialog({
  className,
  classroom,
  activity,
  title,
  onConfirm,
  onClose,
}: ActivateDialogProps) {
  const tr = useTranslation();
  const dialog = useActivateDialog(classroom, activity, onClose);

  return (
    <ViewDialog
      className={$.join(className, Styles.activateDialog)}
      title={title}
      buttonCancel={{ children: tr.cancel, onClick: onClose }}
      buttonValidate={{
        children: tr.confirm,
        enabled: !dialog.isLoading && !dialog.isCurrent,
        onClick: onConfirm,
      }}
    >
      <p>{dialog.isCurrent ? tr.alreadyCurrent : tr.question}</p>
      <div className={Styles.links}>
        <ViewButton variant="text" color="secondary-5" onClick={dialog.open}>
          {tr.open}
        </ViewButton>
        <ViewButton variant="text" color="secondary-5" onClick={dialog.results}>
          {tr.results}
        </ViewButton>
      </div>
    </ViewDialog>
  );
}
