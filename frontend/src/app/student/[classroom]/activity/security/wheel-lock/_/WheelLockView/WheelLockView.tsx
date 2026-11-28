import {
  IconChevronDoubleLeft,
  IconChevronDoubleRight,
  IconChevronLeft,
  IconChevronRight,
  Theme,
  ViewFloatingButton,
} from "@tolokoban/ui";

import { useRotationButtons, useWheelLockScene } from "./hooks";

import Styles from "./WheelLockView.module.css";

const $ = Theme.classNames;

export interface WheelLockViewProps {
  className?: string;
}

/**
 * The three metallic wheels of a safe's combination lock, in 3D.
 * Their pins are randomized each time the component mounts.
 * Floating buttons rotate the red wheel by one sector (30°) or by a full turn.
 */
export function WheelLockView({ className }: WheelLockViewProps) {
  const { refCanvas, rotate } = useWheelLockScene();
  const { enabled, handleRotate } = useRotationButtons(rotate);
  return (
    <div className={$.join(className, Styles.wheelLockView)}>
      <canvas ref={refCanvas} />
      <div className={Styles.left}>
        <ViewFloatingButton
          icon={IconChevronLeft}
          enabled={enabled}
          onClick={() => handleRotate(-1)}
        />
        <ViewFloatingButton
          icon={IconChevronDoubleLeft}
          enabled={enabled}
          onClick={() => handleRotate(-12)}
        />
      </div>
      <div className={Styles.right}>
        <ViewFloatingButton
          icon={IconChevronRight}
          enabled={enabled}
          onClick={() => handleRotate(+1)}
        />
        <ViewFloatingButton
          icon={IconChevronDoubleRight}
          enabled={enabled}
          onClick={() => handleRotate(+12)}
        />
      </div>
    </div>
  );
}
