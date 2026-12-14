import React from "react";

/** Zoom factor applied by a click. */
const ZOOM = 2;

/** Beyond this distance (in pixels) between pointer down and up, it is a pan, not a click. */
const CLICK_TOLERANCE = 5;

interface View {
  zoomed: boolean;
  /** Translation of the zoomed content, in pixels (always between `-size * (ZOOM - 1)` and 0). */
  x: number;
  y: number;
}

const FIT_VIEW: View = { zoomed: false, x: 0, y: 0 };

/** Drag in progress. */
interface Drag {
  pointerId: number;
  startX: number;
  startY: number;
  startView: View;
  /** `true` as soon as the pointer moved beyond `CLICK_TOLERANCE`. */
  moved: boolean;
}

/**
 * Click-to-zoom and drag-to-pan for the content of the returned `ref` element.
 * The content must be transformed with the returned `style` (origin at the top left corner).
 * Caution: the view goes back to the fit view when the window is resized,
 * since the translation is only valid for a given size.
 */
export function useZoom() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [view, setView] = React.useState<View>(FIT_VIEW);
  const [dragging, setDragging] = React.useState(false);
  const drag = React.useRef<Drag | null>(null);
  React.useEffect(() => {
    const reset = () => setView(FIT_VIEW);
    globalThis.addEventListener("resize", reset);
    return () => globalThis.removeEventListener("resize", reset);
  }, []);

  const handlers = {
    onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
      if (event.button !== 0 || drag.current) return;

      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startView: view,
        moved: false,
      };
    },
    onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
      const current = drag.current;
      if (current?.pointerId !== event.pointerId) return;

      const dx = event.clientX - current.startX;
      const dy = event.clientY - current.startY;
      if (!current.moved && Math.hypot(dx, dy) < CLICK_TOLERANCE) return;

      current.moved = true;
      if (!current.startView.zoomed) return;

      setDragging(true);
      setView(clampView(event.currentTarget, current.startView.x + dx, current.startView.y + dy));
    },
    onPointerUp(event: React.PointerEvent<HTMLDivElement>) {
      const current = drag.current;
      if (current?.pointerId !== event.pointerId) return;

      drag.current = null;
      setDragging(false);
      if (current.moved) return;

      setView(view.zoomed ? FIT_VIEW : zoomAt(event.currentTarget, event.clientX, event.clientY));
    },
    onPointerCancel() {
      drag.current = null;
      setDragging(false);
    },
  };

  return {
    ref,
    zoomed: view.zoomed,
    dragging,
    handlers,
    style: {
      transform: view.zoomed ? `translate(${view.x}px, ${view.y}px) scale(${ZOOM})` : "none",
    } satisfies React.CSSProperties,
  };
}

/** @returns The zoomed view that keeps the point under the cursor at the same position. */
export function zoomAt(element: HTMLElement, clientX: number, clientY: number): View {
  const rect = element.getBoundingClientRect();
  const px = clientX - rect.left;
  const py = clientY - rect.top;
  // The point `p` of the fit view goes to `ZOOM * p + t`: it stays in place with `t = p - ZOOM * p`.
  return clampView(element, px - ZOOM * px, py - ZOOM * py);
}

/** @returns A zoomed view whose content always covers the whole `element`. */
export function clampView(element: HTMLElement, x: number, y: number): View {
  const { width, height } = element.getBoundingClientRect();
  return {
    zoomed: true,
    x: clamp(x, -width * (ZOOM - 1), 0),
    y: clamp(y, -height * (ZOOM - 1), 0),
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
