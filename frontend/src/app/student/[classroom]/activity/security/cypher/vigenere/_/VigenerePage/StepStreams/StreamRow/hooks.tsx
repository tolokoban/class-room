import { useModal } from "@tolokoban/ui";

import type { StreamInfo } from "../../types";
import { StreamDialog } from "./StreamDialog";

/** @returns A function that opens a modal with the frequencies of the letters of a stream. */
export function useShowStream() {
  const modal = useModal();
  return (index: number, stream: StreamInfo) => {
    const hide = modal.show({
      content: <StreamDialog index={index} stream={stream} onClose={() => hide()} />,
    });
  };
}
