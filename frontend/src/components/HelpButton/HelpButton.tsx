import { IconHelp, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import type { HelpPageId } from "@/app/help/_/pages";
import { gotoTarget } from "@/app/routes";

import { useTranslation } from "./translation";

import Styles from "./HelpButton.module.css";

const $ = Theme.classNames;

/** Name of the tab of the help: all the help buttons open their page in the same tab. */
const HELP_TARGET = "HELP";

export interface HelpButtonProps {
  className?: string;
  /** The page of the help to open (`#/help/{page}`). */
  page: HelpPageId;
}

/** Floating button that opens a page of the help in the tab `HELP`. */
export function HelpButton({ className, page }: HelpButtonProps) {
  const tr = useTranslation();

  return (
    <ViewTooltip className={$.join(className, Styles.helpButton)} content={tr.help}>
      <ViewFloatingButton
        size="S"
        icon={IconHelp}
        onClick={() => gotoTarget(HELP_TARGET, "/help/[page]", page)}
      />
    </ViewTooltip>
  );
}
