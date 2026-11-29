import { Theme } from "@tolokoban/ui";

import { useTranslation } from "./translation";

import Styles from "./EmailChoice.module.css";

const $ = Theme.classNames;

export interface EmailChoiceProps {
  className?: string;
  /** `true` for the "Dangerous" choice, `false` (default) for "Harmless". */
  dangerous?: boolean;
}

/** Caption of one of the two possible answers of the quiz. */
export function EmailChoice({ className, dangerous = false }: EmailChoiceProps) {
  const tr = useTranslation();
  return (
    <div className={$.join(className, Styles.emailChoice)}>
      <span className={Styles.icon}>{dangerous ? "☠" : "✔"}</span>
      <strong>{dangerous ? tr.dangerous : tr.safe}</strong>
    </div>
  );
}
