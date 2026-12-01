import { IconMail, Theme, ViewButton } from "@tolokoban/ui";

import { contactAdmin } from "./contact";
import { useCopyrightReminder } from "./CopyrightReminder";
import { useTranslation } from "./translation";

import Styles from "./DemoBanner.module.css";

const $ = Theme.classNames;

export interface DemoBannerProps {
  className?: string;
}

/**
 * Shown above everything else in demo mode.
 * Also opens a copyright reminder modal every 3 minutes.
 */
export function DemoBanner({ className }: DemoBannerProps) {
  const tr = useTranslation();
  useCopyrightReminder();

  return (
    <div className={$.join(className, Styles.demoBanner)}>
      <div>
        <strong>{tr.title}</strong> {tr.message}
      </div>
      <ViewButton icon={IconMail} color="neutral-9" onClick={contactAdmin}>
        {tr.contact}
      </ViewButton>
    </div>
  );
}
