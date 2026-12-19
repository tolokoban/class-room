import { Theme } from "@tolokoban/ui";

import { Md } from "@/components/Md";
import { useTranslation } from "./translation";

import Styles from "./ActivityDescription.module.css";

const $ = Theme.classNames;

export interface ActivityDescriptionProps {
  className?: string;
  markdown: string;
}

export function ActivityDescription({ className, markdown }: ActivityDescriptionProps) {
  const tr = useTranslation();
  return (
    <details className={$.join(className, Styles.activityDescription)}>
      <summary>{tr.summary}</summary>
      <Md value={markdown} />
    </details>
  );
}
