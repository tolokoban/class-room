import { Theme } from "@tolokoban/ui";

import Styles from "./MergeIcon.module.css";

const $ = Theme.classNames;

export interface MergeIconProps {
  className?: string;
}

/**
 * Icon of the "merge cells" button, drawn like the one of Excel and LibreOffice Calc:
 * a block of cells whose middle row is crossed by a double arrow.
 * It uses the current text color.
 */
export function MergeIcon({ className }: MergeIconProps) {
  return (
    <svg
      className={$.join(className, Styles.mergeIcon)}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="3" width="20" height="18" rx="1" />
      <path d="M2 8h20M2 16h20M9 3v5M15 3v5M9 16v5M15 16v5" />
      <path d="M5.5 12h13M8 9.5 5.5 12 8 14.5M16 9.5l2.5 2.5-2.5 2.5" />
    </svg>
  );
}
