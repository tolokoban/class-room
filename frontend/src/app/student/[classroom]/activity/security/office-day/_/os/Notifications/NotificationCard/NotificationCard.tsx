import { Theme } from "@tolokoban/ui";

import { useRuntime, useText } from "../../../context";
import type { OsNotification } from "../../../engine/runtime";
import { useTranslation } from "../../../translation";
import { launcherOf } from "../../apps";
import { AppIcon } from "../../AppIcon";

import Styles from "./NotificationCard.module.css";

const $ = Theme.classNames;

export interface NotificationCardProps {
  className?: string;
  notification: OsNotification;
}

/**
 * A notification: click it to open the app concerned, or use its buttons (requests of the OS).
 */
export function NotificationCard({ className, notification }: NotificationCardProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const t = useText();
  const request = notification.request ? runtime.requests.get(notification.request) : undefined;

  return (
    <div className={$.join(className, Styles.notificationCard)}>
      <button
        type="button"
        className={Styles.body}
        onClick={() => runtime.openNotification(notification.key)}
      >
        <AppIcon
          className={Styles.icon}
          id={notification.app ? launcherOf(notification.app) : "settings"}
        />
        <div>
          <strong>{t(notification.title)}</strong>
          <span>{t(notification.text)}</span>
        </div>
      </button>
      <button
        type="button"
        className={Styles.close}
        aria-label={tr.close}
        onClick={() => runtime.dismissNotification(notification.key)}
      >
        ✕
      </button>
      {request && (
        <footer>
          {request.actions.map((action) => (
            <button
              key={action.id}
              type="button"
              onClick={() => runtime.answerRequest(request.id, action.id)}
            >
              {t(action.label)}
            </button>
          ))}
        </footer>
      )}
    </div>
  );
}
