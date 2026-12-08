import { Help } from "./Help";
import { useModalDialog } from "@/components/ModalDialog";

/** @returns The function that shows the help, and the dialog element to render. */
export function useShowHelp() {
  const dialog = useModalDialog();
  return {
    showHelp: () => dialog.show(<Help onClose={dialog.hide} />),
    helpDialog: dialog.element,
  };
}
