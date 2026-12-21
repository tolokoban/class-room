import { IconHelp, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import type { HelpPageId } from "@/app/help/_/pages";

import { openHelpPage, useMountedHelpPage } from "./current";
import { useTranslation } from "./translation";

import Styles from "./HelpButton.module.css";

const $ = Theme.classNames;

export interface HelpButtonProps {
  className?: string;
  /** The page of the help to open (`#/help/{page}`). */
  page: HelpPageId;
}

/**
 * Floating button that opens a page of the help in the tab `HELP`.
 * As long as it is mounted, the key `F1` opens the same page (see `useHelpKey()`).
 */
export function HelpButton({ className, page }: HelpButtonProps) {
  const tr = useTranslation();
  useMountedHelpPage(page);

  return (
    <ViewTooltip className={$.join(className, Styles.helpButton)} content={tr.help}>
      <ViewFloatingButton size="S" icon={IconHelp} onClick={() => openHelpPage(page)} />
    </ViewTooltip>
  );
}
