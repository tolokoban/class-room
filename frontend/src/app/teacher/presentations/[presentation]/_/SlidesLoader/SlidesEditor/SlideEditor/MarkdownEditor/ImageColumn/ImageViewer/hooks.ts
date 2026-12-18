import React from "react";

/** The image is displayed at `scale`, its top left corner at (`x`, `y`) in the viewport. */
export interface View {
  scale: number;
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

/** The image can't be enlarged more than that. */
const MAX_SCALE = 16;
/** Zoom factor for one pixel of wheel. */
const WHEEL_FACTOR = 1.002;

/**
 * Zoom (wheel) and pan (drag) of an image in the element of the returned `ref`.
 * The image must get the returned `style` and `handleLoad`.
 * A double-click, or a resize of the element, fits the image again.
 */
export function useImageViewer() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [size, setSize] = React.useState<Size | null>(null);
  const [view, setView] = React.useState<View | null>(null);
  const fit = React.useCallback(() => {
    const element = ref.current;
    if (element && size) setView(fitView(getViewport(element), size));
  }, [size]);
  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    return () => observer.disconnect();
  }, [fit]);
  useWheelZoom(ref, size, setView);
  const pan = usePan(view, setView);

  return {
    ref,
    /** Natural size of the image, once it is loaded. */
    size,
    dragging: pan.dragging,
    style: (view
      ? { transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }
      : { visibility: "hidden" }) satisfies React.CSSProperties,
    handleLoad: (event: React.SyntheticEvent<HTMLImageElement>) => {
      const { naturalWidth, naturalHeight } = event.currentTarget;
      setSize({ width: naturalWidth, height: naturalHeight });
    },
    handlers: { ...pan.handlers, onDoubleClick: fit },
  };
}

/**
 * Zoom around the cursor with the wheel. It is a native listener: React's ones are passive,
 * and the page must not scroll.
 */
function useWheelZoom(
  ref: React.RefObject<HTMLDivElement | null>,
  size: Size | null,
  setView: React.Dispatch<React.SetStateAction<View | null>>,
) {
  React.useEffect(() => {
    const element = ref.current;
    if (!element || !size) return;

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = element.getBoundingClientRect();
      const minScale = fitView(getViewport(element), size).scale;
      setView(
        (view) =>
          view &&
          zoomView(
            view,
            event.clientX - rect.left,
            event.clientY - rect.top,
            WHEEL_FACTOR ** -event.deltaY,
            minScale,
          ),
      );
    };
    element.addEventListener("wheel", handleWheel, { passive: false });
    return () => element.removeEventListener("wheel", handleWheel);
  }, [ref, size, setView]);
}

/** Move the image by dragging it. */
function usePan(view: View | null, setView: React.Dispatch<React.SetStateAction<View | null>>) {
  const drag = React.useRef<{ pointerId: number; x: number; y: number; start: View } | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const stop = () => {
    drag.current = null;
    setDragging(false);
  };

  return {
    dragging,
    handlers: {
      onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
        if (event.button !== 0 || !view) return;

        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = {
          pointerId: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          start: view,
        };
        setDragging(true);
      },
      onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
        const current = drag.current;
        if (current?.pointerId !== event.pointerId) return;

        setView({
          ...current.start,
          x: current.start.x + event.clientX - current.x,
          y: current.start.y + event.clientY - current.y,
        });
      },
      onPointerUp: stop,
      onPointerCancel: stop,
    },
  };
}

function getViewport(element: HTMLElement): Size {
  return { width: element.clientWidth, height: element.clientHeight };
}

/** @returns The view where the whole image is visible and centered, never enlarged. */
export function fitView(viewport: Size, image: Size): View {
  const scale = Math.min(1, viewport.width / image.width, viewport.height / image.height);
  return {
    scale,
    x: (viewport.width - image.width * scale) / 2,
    y: (viewport.height - image.height * scale) / 2,
  };
}

/**
 * @param x Position of the cursor in the viewport: this point of the image does not move.
 * @param factor Multiplies the scale, which stays between `minScale` and `MAX_SCALE`.
 */
export function zoomView(view: View, x: number, y: number, factor: number, minScale: number): View {
  const scale = Math.min(MAX_SCALE, Math.max(minScale, view.scale * factor));
  const ratio = scale / view.scale;
  return { scale, x: x - (x - view.x) * ratio, y: y - (y - view.y) * ratio };
}
