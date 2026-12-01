import { useModal } from "@tolokoban/ui";
import React from "react";

import { CopyrightReminder } from "./CopyrightReminder";

/** Delay between two copyright reminders: 3 minutes. */
const REMINDER_PERIOD_MS = 3 * 60 * 1000;

/**
 * Opens the copyright reminder modal every 3 minutes, as long as the
 * calling component is mounted (it must only be mounted in demo mode).
 *
 * The countdown restarts when the modal is closed, so reminders never pile up
 * if the user leaves one open, and they always get 3 full minutes of use
 * between two reminders.
 */
export function useCopyrightReminder() {
  const modal = useModal();

  React.useEffect(() => {
    let timeout = 0;
    let hide: (() => void) | null = null;
    const schedule = () => {
      timeout = window.setTimeout(show, REMINDER_PERIOD_MS);
    };
    const close = () => {
      hide?.();
      hide = null;
      schedule();
    };
    const show = () => {
      hide = modal.show({
        autoClosable: false,
        content: <CopyrightReminder onClose={close} />,
      });
    };
    schedule();
    return () => {
      window.clearTimeout(timeout);
      hide?.();
    };
  }, [modal]);
}
