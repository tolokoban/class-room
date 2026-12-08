import type React from "react";

import { isMac } from "../../../platform";
import { useTranslation } from "./translation";

const MAC = isMac();

/**
 * Labels and position of the context menu.
 * The menu opens on the left (or above) of the mouse when it is in the right half
 * (or bottom half) of the screen, so that it always stays visible.
 */
export function useContextMenu(x: number, y: number, onClose: () => void) {
  const tr = useTranslation();
  const style: React.CSSProperties = {
    left: `${x}px`,
    top: `${y}px`,
    translate: `${x > window.innerWidth / 2 ? "-100%" : "0"} ${y > window.innerHeight / 2 ? "-100%" : "0"}`,
  };
  return {
    items: [tr.open, tr.cut, tr.copy, tr.rename, tr.delete],
    compressLabel: MAC ? tr.compressMac : tr.compress,
    style,
    /** A click (left or right) outside of the menu closes it. */
    handleClose: (event: React.MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();
      onClose();
    },
  };
}
