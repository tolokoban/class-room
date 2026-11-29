import React from "react";

import { TURN_DURATION, WheelLockScene } from "./scene";
import { makeInitialSequence, makeRandomWheels } from "./wheels";

/**
 * Create the 3D scene in the canvas, and delete it when the component unmounts.
 * The pins of the wheels are randomized each time the component mounts.
 *
 * `rotate(sectors, onEnd)` animates the red wheel of `sectors * 30` degrees
 * (a full turn lasts 1 second), then calls `onEnd()`.
 * `onEnd()` is never called if the component unmounts during the animation.
 *
 * `moveBar(offsetY, onEnd, duration)` animates the bar along the Y axis
 * (see `WheelLockScene.moveBar()`).
 *
 * `isSolved()` tells if all the wheels are at sector 0 (see `WheelLockScene.solved`).
 *
 * `ready` becomes `true` once the GLB file and the dial texture are loaded.
 * Before that, `rotate()` does nothing and calls `onEnd()` immediately.
 */
export function useWheelLockScene() {
  const refCanvas = React.useRef<HTMLCanvasElement | null>(null);
  const refScene = React.useRef<WheelLockScene | null>(null);
  const [wheels] = React.useState(makeRandomWheels);
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    const canvas = refCanvas.current;
    if (!canvas) return;

    const scene = new WheelLockScene(canvas, wheels);
    refScene.current = scene;
    let mounted = true;
    void scene.ready.then(() => {
      if (mounted) setReady(true);
    });
    return () => {
      mounted = false;
      setReady(false);
      scene.delete();
      if (refScene.current === scene) refScene.current = null;
    };
  }, [wheels]);
  const rotate = React.useCallback(
    (sectors: number, onEnd: () => void, turnDuration = TURN_DURATION) => {
      const scene = refScene.current;
      if (scene) scene.rotateRedWheel(sectors, onEnd, turnDuration);
      else onEnd();
    },
    [],
  );
  const moveBar = React.useCallback((offsetY: number, onEnd: () => void, duration: number) => {
    const scene = refScene.current;
    if (scene) scene.moveBar(offsetY, onEnd, duration);
    else onEnd();
  }, []);
  const isSolved = React.useCallback(() => refScene.current?.solved ?? false, []);
  return { refCanvas, ready, rotate, moveBar, isSolved };
}

/** Translation of the bar along the Y axis while the wheels are free to rotate. */
const UNLOCKED_BAR_OFFSET_Y = 1.5;
/** Duration of a move of the bar, in seconds. */
const BAR_DURATION = 0.5;
/** The initial rotation is this many times faster than the ones of the floating buttons. */
const INITIAL_ROTATION_SPEED = 4;

/**
 * Handler for the rotation buttons.
 *
 * The buttons are disabled until the end of the initial animation (see `useInitialRotation()`),
 * while the red wheel is rotating, and for good once the safe is open.
 * After each rotation (or sequence of rotations), if all the wheels are at sector 0,
 * `solved` becomes `true` and the bar moves back to its initial position to lock the wheels.
 *
 * `handleRotate(sectors, turnDuration)` rotates the red wheel of `sectors * 30` degrees.
 * `turnDuration` is the duration of a full turn in seconds (default to `TURN_DURATION`).
 *
 * `handleRotateSequence(sequence, turnDuration)` plays the rotations of `sequence` one after
 * the other. The buttons stay disabled, and `solved` is only checked, at the end of the sequence.
 * @param scene Result of `useWheelLockScene()`.
 */
export function useRotationButtons({
  rotate,
  moveBar,
  isSolved,
}: Pick<ReturnType<typeof useWheelLockScene>, "rotate" | "moveBar" | "isSolved">) {
  const [idle, setIdle] = React.useState(false);
  const [solved, setSolved] = React.useState(false);
  const handleRotateSequence = React.useCallback(
    (sequence: number[], turnDuration?: number) => {
      setIdle(false);
      const handleEnd = () => {
        if (!isSolved()) {
          setIdle(true);
          return;
        }

        setSolved(true);
        moveBar(0, () => {}, BAR_DURATION);
      };
      const play = (index: number) => {
        if (index >= sequence.length) handleEnd();
        else rotate(sequence[index], () => play(index + 1), turnDuration);
      };
      play(0);
    },
    [rotate, moveBar, isSolved],
  );
  const handleRotate = React.useCallback(
    (sectors: number, turnDuration?: number) => handleRotateSequence([sectors], turnDuration),
    [handleRotateSequence],
  );
  return { enabled: idle && !solved, solved, handleRotate, handleRotateSequence };
}

/**
 * As soon as the scene is ready (GLB file and dial texture loaded), move the bar of
 * `UNLOCKED_BAR_OFFSET_Y` along the Y axis to free the wheels, then rotate the red wheel
 * `INITIAL_ROTATION_SPEED` times faster than with the floating buttons, three times:
 * `sectors`, then back in the other direction, then forward again (see `makeInitialSequence()`).
 * Runs again if the scene is recreated.
 * @param ready See `useWheelLockScene()`.
 * @param moveBar See `useWheelLockScene()`.
 * @param handleRotateSequence See `useRotationButtons()`.
 * @param sectors Number of sectors of 30 degrees to rotate. Can be negative.
 */
export function useInitialRotation(
  ready: boolean,
  moveBar: (offsetY: number, onEnd: () => void, duration: number) => void,
  handleRotateSequence: (sequence: number[], turnDuration?: number) => void,
  sectors: number,
) {
  React.useEffect(() => {
    if (!ready) return;

    moveBar(
      UNLOCKED_BAR_OFFSET_Y,
      () =>
        handleRotateSequence(makeInitialSequence(sectors), TURN_DURATION / INITIAL_ROTATION_SPEED),
      BAR_DURATION,
    );
    // Only when the scene becomes ready, not when `sectors` changes.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, moveBar, handleRotateSequence]);
}
