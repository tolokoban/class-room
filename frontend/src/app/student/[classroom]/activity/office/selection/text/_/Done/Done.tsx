import { Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useTranslation } from "./translation";

import Styles from "./Done.module.css";

const $ = Theme.classNames;

export interface DoneProps {
  className?: string;
  onRestart(): void;
}

export function Done({ className, onRestart }: DoneProps) {
  const tr = useTranslation();
  return (
    <div className={$.join(className, Styles.done)}>
      <p>{tr.congratulations}</p>
      <UiButton onClick={onRestart}>{tr.restart}</UiButton>
    </div>
  );
}
