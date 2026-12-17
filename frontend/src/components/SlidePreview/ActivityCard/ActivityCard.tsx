import { Theme } from "@tolokoban/ui";

import { useActivityInfo } from "@/components/ActivitiesList";

import { useTranslation } from "./translation";

import Styles from "./ActivityCard.module.css";

const $ = Theme.classNames;

export interface ActivityCardProps {
  className?: string;
  /** Code of the activity, or "" if it has not been chosen yet. */
  code: string;
}

/** Preview of an activity slide: only its title, or a warning if it does not exist anymore. */
export function ActivityCard({ className, code }: ActivityCardProps) {
  const tr = useTranslation();
  const { status, title } = useActivityInfo(code);

  return (
    <section
      className={$.join(className, Styles.activityCard, status === "missing" && Styles.missing)}
    >
      <small>{tr.activity}</small>
      {status === "none" ? <em>{tr.none}</em> : <strong>{title}</strong>}
      {status === "missing" && <em>{tr.missing}</em>}
    </section>
  );
}
