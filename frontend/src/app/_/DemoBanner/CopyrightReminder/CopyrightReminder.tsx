import { Theme, ViewDialog } from "@tolokoban/ui";

import { contactAdmin } from "../contact";
import { useTranslation } from "./translation";

import Styles from "./CopyrightReminder.module.css";

const $ = Theme.classNames;

export interface CopyrightReminderProps {
  className?: string;
  onClose(): void;
}

/**
 * Modal reminding the demo user that the content is copyrighted,
 * and that they can contact the administrator to get full access.
 */
export function CopyrightReminder({ className, onClose }: CopyrightReminderProps) {
  const tr = useTranslation();
  const handleContact = () => {
    onClose();
    contactAdmin();
  };

  return (
    <ViewDialog
      className={$.join(className, Styles.copyrightReminder)}
      title={tr.title}
      buttonCancel={{ children: tr.close, onClick: onClose }}
      buttonValidate={{ children: tr.contact, onClick: handleContact }}
    >
      <p>{tr.message}</p>
      <p>{tr.hint}</p>
    </ViewDialog>
  );
}
