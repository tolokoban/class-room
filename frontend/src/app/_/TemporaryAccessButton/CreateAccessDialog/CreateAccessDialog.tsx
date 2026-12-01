import { Theme, ViewDialog, ViewInputNumber, ViewInputText } from "@tolokoban/ui";

import { AccessLink } from "@/components/AccessLink";

import { useCreateAccessDialog } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./CreateAccessDialog.module.css";

const $ = Theme.classNames;

export interface CreateAccessDialogProps {
  className?: string;
  /** Code of the activity to share, e.g. `security/cypher/vigenere`. */
  activity: string;
  onClose(this: void): void;
}

/**
 * Ask for the title, the duration and the password of a new temporary access
 * to `activity`. Once created, its link is displayed.
 */
export function CreateAccessDialog({ className, activity, onClose }: CreateAccessDialogProps) {
  const tr = useTranslation();
  const form = useCreateAccessDialog(activity);

  if (form.createdId) {
    return (
      <ViewDialog
        className={$.join(className, Styles.createAccessDialog)}
        title={tr.createdTitle}
        buttonValidate={{ children: tr.close, onClick: onClose }}
      >
        <p>{tr.createdHint}</p>
        <AccessLink id={form.createdId} />
      </ViewDialog>
    );
  }

  return (
    <ViewDialog
      className={$.join(className, Styles.createAccessDialog)}
      title={tr.title}
      buttonCancel={{ children: tr.cancel, onClick: onClose }}
      buttonValidate={{
        children: tr.create,
        enabled: form.valid,
        waiting: form.isPending,
        onClick: form.submit,
      }}
    >
      <div className={Styles.form}>
        <p>{tr.activity$(form.activityTitle)}</p>
        <ViewInputText
          label={tr.titleLabel}
          value={form.title}
          onChange={form.setTitle}
          autofocus
        />
        <ViewInputNumber
          label={tr.days}
          min={1}
          max={365}
          value={form.days}
          onChange={form.setDays}
        />
        <ViewInputText
          label={tr.password}
          value={form.password}
          onChange={form.setPassword}
          onEnterKeyPressed={form.submit}
        />
      </div>
    </ViewDialog>
  );
}
