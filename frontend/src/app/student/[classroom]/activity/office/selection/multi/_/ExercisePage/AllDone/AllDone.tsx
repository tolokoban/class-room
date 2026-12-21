import { Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useTranslation } from "./translation";

import Styles from "./AllDone.module.css";

const $ = Theme.classNames;

export interface AllDoneProps {
  className?: string;
  onRestart(): void;
}

/** Displayed when all the exercises of a page are done. */
export function AllDone({ className, onRestart }: AllDoneProps) {
  const tr = useTranslation();
  return (
    <div className={$.join(className, Styles.allDone)}>
      <p>{tr.congratulations}</p>
      <p>{tr.wait}</p>
      <UiButton onClick={onRestart}>{tr.restart}</UiButton>
    </div>
  );
}
