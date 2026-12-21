import { Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useTranslation } from "./translation";

import Styles from "./Header.module.css";

const $ = Theme.classNames;

export interface HeaderProps {
  className?: string;
  /** Number of images the perceptron has learnt from. */
  steps: number;
  onRestart(): void;
}

export function Header({ className, steps, onRestart }: HeaderProps) {
  const tr = useTranslation();
  return (
    <header className={$.join(className, Styles.header)}>
      <h1>{tr.title}</h1>
      <div>
        <strong>{tr.steps$(`${steps}`)}</strong>
        <UiButton onClick={onRestart}>{tr.restart}</UiButton>
      </div>
    </header>
  );
}
