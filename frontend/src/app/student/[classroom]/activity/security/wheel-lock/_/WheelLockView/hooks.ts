import React from "react";

import { WheelLockScene } from "./scene";
import { makeRandomWheels } from "./wheels";

/**
 * Create the 3D scene in the canvas, and delete it when the component unmounts.
 * The pins of the wheels are randomized each time the component mounts.
 *
 * `rotate(sectors, onEnd)` animates the red wheel of `sectors * 30` degrees
 * (a full turn lasts 1 second), then calls `onEnd()`.
 * `onEnd()` is never called if the component unmounts during the animation.
 */
export function useWheelLockScene() {
  const refCanvas = React.useRef<HTMLCanvasElement | null>(null);
  const refScene = React.useRef<WheelLockScene | null>(null);
  const [wheels] = React.useState(makeRandomWheels);
  React.useEffect(() => {
    const canvas = refCanvas.current;
    if (!canvas) return;

    const scene = new WheelLockScene(canvas, wheels);
    refScene.current = scene;
    return () => {
      scene.delete();
      if (refScene.current === scene) refScene.current = null;
    };
  }, [wheels]);
  const rotate = React.useCallback((sectors: number, onEnd: () => void, turnDuration = 3) => {
    const scene = refScene.current;
    if (scene) scene.rotateRedWheel(sectors, onEnd, turnDuration);
    else onEnd();
  }, []);
  return { refCanvas, rotate };
}

/**
 * Handler for the rotation buttons: they are all disabled while the red wheel is rotating.
 * @param rotate See `useWheelLockScene()`.
 */
export function useRotationButtons(rotate: (sectors: number, onEnd: () => void) => void) {
  const [enabled, setEnabled] = React.useState(true);
  const handleRotate = React.useCallback(
    (sectors: number) => {
      setEnabled(false);
      rotate(sectors, () => setEnabled(true));
    },
    [rotate],
  );
  return { enabled, handleRotate };
}
