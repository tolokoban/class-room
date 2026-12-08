import { FILES } from "../files";
import { findSelectionHint } from "../hint";
import { WrongSelection } from "./WrongSelection";
import { type ModalDialogController } from "@/components/ModalDialog";

/**
 * @param dialog The dialog of the activity (see `useModalDialog()`),
 * rendered inside its layout so that it is visible in fullscreen mode.
 * @returns A function that shows the dialog `WrongSelection`
 * with a hint about the first file whose selection is wrong.
 * Nothing is shown if both selections are the same.
 * Its button calls `onRetry` (which must restart the exercise, clicks counter included):
 * that is why the dialog cannot be closed with `Escape` or a click outside of it.
 */
export function useShowWrongSelection(dialog: ModalDialogController) {
  return (mask: number, expected: number, onRetry: () => void) => {
    const hint = findSelectionHint(mask, expected, FILES.length);
    if (!hint) return;

    dialog.show(
      <WrongSelection
        hint={hint}
        onClose={() => {
          dialog.hide();
          onRetry();
        }}
      />,
      { autoClosable: false },
    );
  };
}
