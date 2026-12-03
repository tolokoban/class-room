import { IconLockClose, IconMore, Theme } from "@tolokoban/ui";

import { useRuntime } from "../../../context";
import { useTranslation } from "../../../translation";

import Styles from "./Tray.module.css";

const $ = Theme.classNames;

export interface TrayProps {
  className?: string;
}

/**
 * Right part of the bar: the notification center (with the number of items waiting),
 * the lock button and the clock.
 */
export function Tray({ className }: TrayProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const count = runtime.notifications.length;

  return (
    <div className={$.join(className, Styles.tray)}>
      <button
        type="button"
        aria-label={tr.notifications}
        onClick={() => runtime.toggleNotificationCenter()}
      >
        <IconMore />
        {count > 0 && <span className={Styles.badge}>{count}</span>}
      </button>
      <button type="button" aria-label={tr.lock} onClick={() => runtime.lock()}>
        <IconLockClose />
      </button>
      <span className={Styles.clock}>{runtime.clockText}</span>
    </div>
  );
}
