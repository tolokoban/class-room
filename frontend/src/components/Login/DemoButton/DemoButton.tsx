import { IconPlay, Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";
import { startDemo } from "@/service/demo/user";

import { useTranslation } from "./translation";

import Styles from "./DemoButton.module.css";

const $ = Theme.classNames;

export interface DemoButtonProps {
  className?: string;
}

export function DemoButton({ className }: DemoButtonProps) {
  const tr = useTranslation();

  return (
    <UiButton
      className={$.join(className, Styles.demoButton)}
      variant="elevated"
      icon={IconPlay}
      onClick={startDemo}
    >
      {tr.demo}
    </UiButton>
  );
}
