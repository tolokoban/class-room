import React from "react";

import { ModalDialog } from "./ModalDialog";

/**
 * Opens and closes the `<dialog>` element according to `open`.
 * @returns The ref of the `<dialog>` and its handlers:
 * `Escape` and clicks on the backdrop call `onCancel`, or are ignored if it is undefined.
 */
export function useModalDialogElement(open: boolean, onCancel: (() => void) | undefined) {
  const ref = React.useRef<HTMLDialogElement | null>(null);
  React.useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);
  return {
    ref,
    handleCancel(event: React.SyntheticEvent<HTMLDialogElement>) {
      // React must stay the only one to decide when the dialog is closed.
      event.preventDefault();
      onCancel?.();
    },
    handleClick(event: React.MouseEvent<HTMLDialogElement>) {
      // The `<dialog>` has no padding: a click on itself is a click on the backdrop.
      if (event.target === event.currentTarget) onCancel?.();
    },
  };
}

export interface ModalDialogOptions {
  /** Close the dialog with `Escape` or a click outside of it. Default to `true`. */
  autoClosable?: boolean;
}

export interface ModalDialogController {
  /**
   * Shows `content` (usually a `<ViewDialog>`), replacing the one currently shown.
   * @returns A function that hides the dialog.
   */
  show(content: React.ReactNode, options?: ModalDialogOptions): () => void;
  hide(): void;
  /** Must be rendered in the component, inside the element that may go fullscreen. */
  element: React.ReactNode;
}

/**
 * A replacement of `useModal()` of `@tolokoban/ui` whose dialog stays visible in fullscreen mode.
 * ⚠️ Do not forget to render `element`: nothing is displayed otherwise.
 * The content is a snapshot taken by `show()`: it does not see later changes of the props
 * of the caller (but its own state and hooks work as usual).
 */
export function useModalDialog(): ModalDialogController {
  const [current, setCurrent] = React.useState<{
    content: React.ReactNode;
    autoClosable: boolean;
  } | null>(null);
  const hide = React.useCallback(() => setCurrent(null), []);
  return {
    show(content, { autoClosable = true } = {}) {
      setCurrent({ content, autoClosable });
      return hide;
    },
    hide,
    element: (
      <ModalDialog open={current !== null} onCancel={current?.autoClosable ? hide : undefined}>
        {current?.content}
      </ModalDialog>
    ),
  };
}
