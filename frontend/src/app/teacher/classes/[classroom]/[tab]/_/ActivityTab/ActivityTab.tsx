import { Theme } from "@tolokoban/ui";

import { ActivitiesList } from "@/components/ActivitiesList";
import { UiButton } from "@/components/UiButton";

import { CurrentActivity } from "../CurrentActivity";
import { useActivityTab } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./ActivityTab.module.css";

const $ = Theme.classNames;

export interface ActivityTabProps {
  className?: string;
  /** Code of the class room. */
  classroom: string;
}

/** The current activity of a class room, and the tree of activities to choose another one. */
export function ActivityTab({ className, classroom }: ActivityTabProps) {
  const tr = useTranslation();
  const { hasActivity, isPending, clear } = useActivityTab(classroom);

  return (
    <div className={$.join(className, Styles.activityTab)}>
      <header>
        <CurrentActivity classroom={classroom} />
        {hasActivity && (
          <UiButton waiting={isPending} onClick={clear}>
            {tr.clear}
          </UiButton>
        )}
      </header>
      <ActivitiesList />
    </div>
  );
}
