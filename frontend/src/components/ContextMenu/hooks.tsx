import React from "react";

import { ContextMenu, ContextMenuItem } from "./ContextMenu";

/**
 * A context menu, opened by the handler of an event `contextmenu`.
 * ⚠️ Do not forget to render `element`: nothing is displayed otherwise.
 */
export function useContextMenu() {
  const [menu, setMenu] = React.useState<{
    x: number;
    y: number;
    above?: boolean;
    items: ContextMenuItem[];
  } | null>(null);

  return {
    /** Show `items` at the position of the mouse, instead of the menu of the browser. */
    open: (event: React.MouseEvent, items: ContextMenuItem[]) => {
      event.preventDefault();
      setMenu({ x: event.clientX, y: event.clientY, items });
    },
    /**
     * Show `items` below an element, usually the button that has been clicked,
     * or above it if `above` is true (for a button at the bottom of the window).
     */
    openAt: (anchor: Element | null, items: ContextMenuItem[], above = false) => {
      const { left, top, bottom } = anchor?.getBoundingClientRect() ?? {
        left: 0,
        top: 0,
        bottom: 0,
      };
      setMenu({ x: left, y: above ? top : bottom, above, items });
    },
    element: menu && <ContextMenu {...menu} onClose={() => setMenu(null)} />,
  };
}

/**
 * Behaviour of the `<menu>` element: it stays inside the window, it takes the focus
 * when it is opened, and gives it back when it is closed.
 * @param above The bottom of the menu is at `y`, instead of its top.
 */
export function useMenuElement(x: number, y: number, onClose: () => void, above = false) {
  const ref = React.useRef<HTMLMenuElement | null>(null);
  const [position, setPosition] = React.useState({ left: x, top: y });
  React.useLayoutEffect(() => {
    const menu = ref.current;
    if (!menu) return;

    setPosition({
      left: Math.max(0, Math.min(x, window.innerWidth - menu.offsetWidth)),
      top: Math.max(
        0,
        Math.min(above ? y - menu.offsetHeight : y, window.innerHeight - menu.offsetHeight),
      ),
    });
  }, [x, y, above]);
  React.useEffect(() => {
    const previous = document.activeElement;
    ref.current?.focus();
    return () => {
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, []);

  return {
    ref,
    style: position,
    /** A click (left or right) outside of the menu only closes it. */
    handleOutside: (event: React.SyntheticEvent) => {
      event.preventDefault();
      event.stopPropagation();
      onClose();
    },
    handleKeyDown: (event: React.KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Tab") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

      event.preventDefault();
      const buttons = [
        ...(ref.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? []),
      ];
      const current = buttons.findIndex((button) => button === document.activeElement);
      const next =
        event.key === "ArrowDown" ? current + 1 : (current < 0 ? 0 : current) - 1 + buttons.length;
      buttons[next % buttons.length]?.focus();
    },
  };
}
