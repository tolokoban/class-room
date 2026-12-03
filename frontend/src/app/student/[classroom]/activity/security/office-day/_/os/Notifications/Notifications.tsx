import { Theme } from "@tolokoban/ui";

import { useRuntime } from "../../context";
import { useTranslation } from "../../translation";
import type { OsKind } from "../../types";
import { NotificationCard } from "./NotificationCard";

import Styles from "./Notifications.module.css";

const $ = Theme.classNames;

export interface NotificationsProps {
  className?: string;
  os: OsKind;
}

/**
 * The notifications that pop up (top-right on macOS, bottom-right elsewhere),
 * and the notification center, opened from the tray.
 */
export function Notifications({ className, os }: NotificationsProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const visible = runtime.notifications.filter((item) => item.visible);

  return (
    <>
      <div className={$.join(className, Styles.toasts, Styles[os])}>
        {visible.map((item) => (
          <NotificationCard key={item.key} notification={item} />
        ))}
      </div>
      {runtime.notificationCenter && (
        <div className={$.join(Styles.center, Styles[os])}>
          <header>{tr.notifications}</header>
          {runtime.notifications.length === 0 && <p>{tr.noNotifications}</p>}
          {runtime.notifications.map((item) => (
            <NotificationCard key={item.key} notification={item} />
          ))}
        </div>
      )}
    </>
  );
}
