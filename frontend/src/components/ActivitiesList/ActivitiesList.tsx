import { Theme } from "@tolokoban/ui";

import { ACTIVITIES } from "./activities";
import { ActivityNode } from "./ActivityNode";
import { useActivityTree } from "./hooks";

import Styles from "./ActivitiesList.module.css";

const $ = Theme.classNames;

export interface ActivitiesListProps {
  className?: string;
}

/**
 * The activities, as a file tree whose folders can be expanded/collapsed.
 * Their state is stored for the class room of the current route.
 */
export function ActivitiesList({ className }: ActivitiesListProps) {
  const tree = useActivityTree();

  return (
    <nav className={$.join(className, Styles.activitiesList)}>
      <ul role="tree">
        {ACTIVITIES.map((activity) => (
          <ActivityNode key={activity[0]} activity={activity} path={[]} tree={tree} />
        ))}
      </ul>
    </nav>
  );
}
