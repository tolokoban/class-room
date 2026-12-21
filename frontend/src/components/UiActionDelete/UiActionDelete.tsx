import { IconDelete, Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useActionDelete } from "./hooks";

import Styles from "./UiActionDelete.module.css";

const $ = Theme.classNames;

export interface UiActionDeleteProps {
  className?: string;
  /** Question displayed in the confirmation dialog. */
  confirm: React.ReactNode;
  /** Called only once the user has confirmed the deletion. */
  onDelete(this: void): void;
  /** If `true`, the icon spins and the button is disabled. */
  waiting?: boolean;
  /** Optional text next to the icon. */
  label?: string;
}

/**
 * Icon button to delete something, after a confirmation.
 */
export function UiActionDelete({
  className,
  confirm,
  onDelete,
  waiting,
  label = "",
}: UiActionDeleteProps) {
  const handleClick = useActionDelete(confirm, onDelete);

  return (
    <UiButton
      className={$.join(className, Styles.uiActionDelete)}
      variant="text"
      color="error"
      label={label}
      icon={IconDelete}
      waiting={waiting}
      onClick={handleClick}
    />
  );
}
