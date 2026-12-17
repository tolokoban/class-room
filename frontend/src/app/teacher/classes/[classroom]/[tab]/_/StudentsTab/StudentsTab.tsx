import { Theme } from "@tolokoban/ui";

import { GroupsDistribution } from "./GroupsDistribution";
import { MaxStudents } from "./MaxStudents";
import { SeatsList } from "./SeatsList";

import Styles from "./StudentsTab.module.css";

const $ = Theme.classNames;

export interface StudentsTabProps {
  className?: string;
  /** Code of the class room. */
  classroom: string;
}

/**
 * Management of the students connected to a class room.
 */
export function StudentsTab({ className, classroom }: StudentsTabProps) {
  return (
    <div className={$.join(className, Styles.studentsTab)}>
      <MaxStudents classroom={classroom} />
      <SeatsList classroom={classroom} />
      <GroupsDistribution classroom={classroom} />
    </div>
  );
}
