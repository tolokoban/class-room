import { Theme, ViewDialog } from "@tolokoban/ui";

import { useTranslation } from "../../translation";

import KEY_URL from "../../pigpen-key.png";
import Styles from "./KeyDialog.module.css";

const $ = Theme.classNames;

export interface KeyDialogProps {
  className?: string;
  onClose(): void;
}

/** Modal showing the key of the cipher: the symbol of each letter. */
export function KeyDialog({ className, onClose }: KeyDialogProps) {
  const tr = useTranslation();
  return (
    <ViewDialog
      className={$.join(className, Styles.keyDialog)}
      title={tr.keyTitle}
      buttonValidate={{ children: tr.close, onClick: onClose }}
    >
      <img src={KEY_URL} alt={tr.keyAlt} />
    </ViewDialog>
  );
}
