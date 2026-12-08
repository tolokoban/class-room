import { Theme, ViewDialog } from "@tolokoban/ui";

import { useTranslation } from "./translation";

const $ = Theme.classNames;

export interface ConfirmResetProps {
  className?: string;
  onCancel(): void;
  onConfirm(): void;
}

/**
 * Asks the teacher to confirm the deletion of all the results of the activity.
 * Meant to be shown in a `<ModalDialog>`, so that it stays visible in fullscreen mode.
 */
export function ConfirmReset({ className, onCancel, onConfirm }: ConfirmResetProps) {
  const tr = useTranslation();
  return (
    <ViewDialog
      className={$.join(className)}
      title={tr.title}
      buttonCancel={{ children: tr.cancel, onClick: onCancel }}
      buttonValidate={{ children: tr.confirm, onClick: onConfirm }}
    >
      <p>{tr.message}</p>
    </ViewDialog>
  );
}
