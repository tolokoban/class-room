import { Theme } from "@tolokoban/ui";
import React from "react";

import { useMenuElement } from "./hooks";

import Styles from "./ContextMenu.module.css";

const $ = Theme.classNames;

export interface ContextMenuAction {
  label: string;
  icon?: React.ReactNode;
  /** The action is visible, but can't be chosen. */
  disabled?: boolean;
  onClick(this: void): void;
}

/** An action, or a horizontal line. */
export type ContextMenuItem = ContextMenuAction | "separator";

export interface ContextMenuProps {
  className?: string;
  /** Position of the mouse in the window. */
  x: number;
  y: number;
  /** The bottom of the menu is at `y`, instead of its top. */
  above?: boolean;
  items: ContextMenuItem[];
  onClose(this: void): void;
}

/**
 * Menu displayed at the position of the mouse (usually with `useContextMenu()`).
 * It is closed by an action, by a click anywhere else, or with `Escape`.
 * The arrow keys move the focus.
 */
export function ContextMenu({ className, x, y, above, items, onClose }: ContextMenuProps) {
  const { ref, style, handleKeyDown, handleOutside } = useMenuElement(x, y, onClose, above);

  return (
    <div
      className={$.join(className, Styles.contextMenu)}
      onPointerDown={handleOutside}
      onContextMenu={handleOutside}
    >
      <menu
        ref={ref}
        role="menu"
        tabIndex={-1}
        style={style}
        onPointerDown={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {items.map((item, index) =>
          item === "separator" ? (
            <li key={index} role="separator" />
          ) : (
            <li key={index} role="none">
              <button
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  onClose();
                  item.onClick();
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            </li>
          ),
        )}
      </menu>
    </div>
  );
}
