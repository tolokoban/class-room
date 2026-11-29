import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../../translation";

import Styles from "./HelpPanel.module.css";

const $ = Theme.classNames;

export interface HelpPanelProps {
  className?: string;
}

/**
 * The 10 most frequent letters, the 10 most frequent pairs of letters and the 5 most frequent
 * double letters in the language of the user.
 * The lists themselves are in the translation files (`frequentLetters`, `frequentPairs`, `frequentDoubles`).
 */
export function HelpPanel({ className }: HelpPanelProps) {
  const tr = useTranslation();
  return (
    <div className={$.join(className, Styles.helpPanel)}>
      <p>{tr.helpLetters}</p>
      <code>{tr.frequentLetters}</code>
      <p>{tr.helpPairs}</p>
      <code>{tr.frequentPairs}</code>
      <p>{tr.helpDoubles}</p>
      <code>{tr.frequentDoubles}</code>
    </div>
  );
}
