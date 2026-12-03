import type React from "react";

import type { DayRuntime, OsWindow } from "../../engine/runtime";

/**
 * @returns The handler of the pointer down on the title bar: it moves the window
 * (its position is a percentage of the desktop area).
 */
export function useWindowDrag(runtime: DayRuntime, win: OsWindow) {
  return (event: React.PointerEvent<HTMLElement>) => {
    if (win.maximized || (event.target as HTMLElement).closest("button")) return;

    const area = event.currentTarget.parentElement?.parentElement;
    if (!area) return;

    event.preventDefault();
    const rect = area.getBoundingClientRect();
    const start = { x: event.clientX, y: event.clientY, left: win.x, top: win.y };
    const handleMove = (move: PointerEvent) => {
      const x = start.left + ((move.clientX - start.x) * 100) / rect.width;
      const y = start.top + ((move.clientY - start.y) * 100) / rect.height;
      runtime.moveWindow(win.key, x, y);
    };
    const handleUp = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
  };
}
