import {
  IconChevronDoubleLeft,
  IconChevronDoubleRight,
  IconChevronLeft,
  IconChevronRight,
  Theme,
  ViewFloatingButton,
} from "@tolokoban/ui";

import { useInitialRotation, useRotationButtons, useWheelLockScene } from "./hooks";
import { SuccessMessage } from "./SuccessMessage";

import Styles from "./WheelLockView.module.css";

const $ = Theme.classNames;

export interface WheelLockViewProps {
  className?: string;
}

/**
 * The three metallic wheels of a safe's combination lock, in 3D.
 * Their pins are randomized each time the component mounts.
 * Floating buttons rotate the red wheel by one sector (30°) or by a full turn.
 * When all the wheels are back to 0, the safe is open: the buttons are disabled
 * and a message slides up from the bottom edge.
 */
export function WheelLockView({ className }: WheelLockViewProps) {
  const scene = useWheelLockScene();
  const { refCanvas, ready, moveBar } = scene;
  const { enabled, solved, handleRotate, handleRotateSequence } = useRotationButtons(scene);
  useInitialRotation(ready, moveBar, handleRotateSequence, 12 + Math.round(12 * Math.random()));

  return (
    <div className={$.join(className, Styles.wheelLockView)}>
      <canvas ref={refCanvas} />
      <div className={Styles.left}>
        <ViewFloatingButton
          icon={IconChevronLeft}
          enabled={enabled}
          onClick={() => handleRotate(+1)}
        />
        <ViewFloatingButton
          icon={IconChevronDoubleLeft}
          enabled={enabled}
          onClick={() => handleRotate(+12)}
        />
      </div>
      <div className={Styles.right}>
        <ViewFloatingButton
          icon={IconChevronRight}
          enabled={enabled}
          onClick={() => handleRotate(-1)}
        />
        <ViewFloatingButton
          icon={IconChevronDoubleRight}
          enabled={enabled}
          onClick={() => handleRotate(-12)}
        />
      </div>
      {solved && <SuccessMessage />}
    </div>
  );
}
