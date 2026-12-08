import React from "react";

import { type Click, isSelected } from "../../explorer";
import { useTranslation } from "./translation";

/** Position of an open context menu. */
interface MenuPosition {
  x: number;
  y: number;
}

export function useFileList(
  mask: number,
  onClick: ((click: Click) => void) | undefined,
  onCompress: (() => void) | undefined,
) {
  const tr = useTranslation();
  const [menu, setMenu] = React.useState<MenuPosition | null>(null);
  return {
    tr,
    menu,
    closeMenu: () => setMenu(null),
    /** `file` is `null` for a click in the empty area of the list. */
    handleClick: (file: number | null) => (event: React.MouseEvent) => {
      event.stopPropagation();
      // On a Mac, ⌘ plays the role of Ctrl.
      onClick?.({ file, ctrl: event.ctrlKey || event.metaKey, shift: event.shiftKey });
    },
    /**
     * The context menu only opens on a selected file. A right-click elsewhere does nothing
     * (and does not change the selection, to keep the number of clicks meaningful).
     */
    handleContextMenu: (file: number | null) => (event: React.MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();
      if (!onCompress || file === null || !isSelected(mask, file)) return;

      setMenu({ x: event.clientX, y: event.clientY });
    },
  };
}
