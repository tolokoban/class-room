import { Theme } from "@tolokoban/ui";

import { useModalDialogElement } from "./hooks";

import Styles from "./ModalDialog.module.css";

const $ = Theme.classNames;

export interface ModalDialogProps {
  className?: string;
  /** The dialog is shown as a modal (`showModal()`) while `open` is true. */
  open: boolean;
  /**
   * Called when the user presses `Escape` or clicks outside of the content.
   * If undefined, the dialog can only be closed by its own buttons.
   */
  onCancel?(): void;
  /** Usually a `<ViewDialog>`. */
  children: React.ReactNode;
}

/**
 * A native `<dialog>` element, shown as a modal.
 * Unlike `useModal()` of `@tolokoban/ui`, it is rendered where it is declared in the tree,
 * so it is still visible when an ancestor is in fullscreen mode.
 */
export function ModalDialog({ className, open, onCancel, children }: ModalDialogProps) {
  const { ref, handleCancel, handleClick } = useModalDialogElement(open, onCancel);
  return (
    <dialog
      ref={ref}
      className={$.join(className, Styles.modalDialog)}
      onCancel={handleCancel}
      onClick={handleClick}
    >
      {open && children}
    </dialog>
  );
}
