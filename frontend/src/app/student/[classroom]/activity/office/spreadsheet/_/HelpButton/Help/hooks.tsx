import { useModal } from "@tolokoban/ui";

import { FunctionsHelp } from "./FunctionsHelp";

/**
 * @returns A function that opens the help on the functions in a full screen modal.
 * The Help dialog stays open under it.
 */
export function useShowFunctionsHelp() {
  const modal = useModal();
  return () => {
    const hide = modal.show({
      // Escape is handled by `FunctionsHelp` itself, so that the Help dialog under it stays open.
      autoClosable: false,
      padding: 0,
      content: <FunctionsHelp onClose={() => hide()} />,
    });
  };
}
