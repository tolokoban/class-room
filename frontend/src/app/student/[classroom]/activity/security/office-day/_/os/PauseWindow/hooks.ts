import React from "react";

/**
 * @returns The position of the Pause window (in % of the desktop area, centered at first)
 * and the handler to move it with its title bar.
 */
export function usePauseWindowDrag() {
  const [position, setPosition] = React.useState({ x: 50, y: 30 });
  return {
    style: { left: `${position.x}%`, top: `${position.y}%` },
    handlePointerDown(event: React.PointerEvent<HTMLElement>) {
      const area = event.currentTarget.parentElement?.parentElement;
      if (!area) return;

      event.preventDefault();
      const rect = area.getBoundingClientRect();
      const start = { x: event.clientX, y: event.clientY, left: position.x, top: position.y };
      const handleMove = (move: PointerEvent) =>
        setPosition({
          x: clamp(start.left + ((move.clientX - start.x) * 100) / rect.width, 10, 90),
          y: clamp(start.top + ((move.clientY - start.y) * 100) / rect.height, 0, 85),
        });
      const handleUp = () => {
        window.removeEventListener("pointermove", handleMove);
        window.removeEventListener("pointerup", handleUp);
      };
      window.addEventListener("pointermove", handleMove);
      window.addEventListener("pointerup", handleUp);
    },
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
