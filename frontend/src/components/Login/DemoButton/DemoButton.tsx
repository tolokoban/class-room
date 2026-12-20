import { IconPlay, Theme, ViewButton } from "@tolokoban/ui";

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
    <ViewButton
      className={$.join(className, Styles.demoButton)}
      variant="elevated"
      icon={IconPlay}
      onClick={startDemo}
    >
      {tr.demo}
    </ViewButton>
  );
}
