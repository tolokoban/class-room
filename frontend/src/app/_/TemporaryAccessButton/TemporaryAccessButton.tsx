import { IconShare, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import { useTemporaryAccessButton } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./TemporaryAccessButton.module.css";

const $ = Theme.classNames;

export interface TemporaryAccessButtonProps {
  className?: string;
}

/**
 * Floating button of the header, only displayed for a teacher (not in demo mode)
 * on the page of an activity that can be shared. It opens a dialog to create
 * a temporary access to this activity (link `#/access/{id}`).
 */
export function TemporaryAccessButton({ className }: TemporaryAccessButtonProps) {
  const tr = useTranslation();
  const button = useTemporaryAccessButton();
  if (!button.visible) return null;

  return (
    <ViewTooltip content={tr.tooltip} attach="top-left">
      <span className={$.join(className, Styles.temporaryAccessButton)} aria-label={tr.tooltip}>
        <ViewFloatingButton size="S" icon={IconShare} onClick={button.open} />
      </span>
    </ViewTooltip>
  );
}
