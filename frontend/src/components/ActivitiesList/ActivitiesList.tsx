import { Theme } from "@tolokoban/ui";

import { ModalDialog } from "@/components/ModalDialog";

import { ActivateDialog } from "./ActivateDialog";
import { ACTIVITIES } from "./activities";
import { ActivityNode } from "./ActivityNode";
import { useActivitySelection, useActivityTree } from "./hooks";

import Styles from "./ActivitiesList.module.css";

const $ = Theme.classNames;

export interface ActivitiesListProps {
  className?: string;
}

/**
 * The activities, as a file tree whose folders can be expanded/collapsed.
 * Their state is stored for the class room of the current route.
 * Clicking an activity asks for a confirmation to make it the current one of this class room.
 */
export function ActivitiesList({ className }: ActivitiesListProps) {
  const tree = useActivityTree();
  const selection = useActivitySelection();
  const { selected } = selection;

  return (
    <nav className={$.join(className, Styles.activitiesList)}>
      <ul role="tree">
        {ACTIVITIES.map((activity) => (
          <ActivityNode
            key={activity[0]}
            activity={activity}
            path={[]}
            tree={tree}
            onSelect={selection.select}
          />
        ))}
      </ul>
      <ModalDialog open={selected !== null} onCancel={selection.close}>
        {selected && (
          <ActivateDialog
            classroom={selection.classroom}
            activity={selected.code}
            title={selected.title}
            onConfirm={selection.confirm}
            onClose={selection.close}
          />
        )}
      </ModalDialog>
    </nav>
  );
}
