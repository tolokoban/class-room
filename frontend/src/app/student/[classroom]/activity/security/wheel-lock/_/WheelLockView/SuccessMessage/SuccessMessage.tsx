import { Theme } from "@tolokoban/ui";

import { useTranslation } from "./translation";

import Styles from "./SuccessMessage.module.css";

const $ = Theme.classNames;

export interface SuccessMessageProps {
  className?: string;
}

/**
 * Message sliding from the bottom of its (positioned) parent, once the safe is open.
 * It is as wide as its text.
 */
export function SuccessMessage({ className }: SuccessMessageProps) {
  const tr = useTranslation();
  return <div className={$.join(className, Styles.successMessage)}>{tr.success}</div>;
}
