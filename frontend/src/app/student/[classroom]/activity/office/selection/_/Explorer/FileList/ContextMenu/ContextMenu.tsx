import { Theme } from "@tolokoban/ui";

import { useContextMenu } from "./hooks";

import Styles from "./ContextMenu.module.css";

const $ = Theme.classNames;

export interface ContextMenuProps {
  className?: string;
  /** Position of the mouse (viewport coordinates) when the menu was opened. */
  x: number;
  y: number;
  onCompress(): void;
  onClose(): void;
}

/**
 * Context menu of the selected files, like the one of Windows 11 (or of the Finder on a Mac).
 * Only the item "Compresser vers..." does something: the others just close the menu.
 */
export function ContextMenu({ className, x, y, onCompress, onClose }: ContextMenuProps) {
  const { items, compressLabel, style, handleClose } = useContextMenu(x, y, onClose);
  return (
    <div
      className={$.join(className, Styles.contextMenu)}
      onClick={handleClose}
      onContextMenu={handleClose}
    >
      <menu style={style} onClick={(event) => event.stopPropagation()}>
        {items.map((label) => (
          <li key={label} onClick={onClose}>
            {label}
          </li>
        ))}
        <hr />
        <li
          onClick={() => {
            onClose();
            onCompress();
          }}
        >
          {compressLabel}
        </li>
      </menu>
    </div>
  );
}
