import { Theme, ViewSpinner } from "@tolokoban/ui";

import { Md } from "@/components/Md";

import { CurrentActivity } from "../CurrentActivity";
import { useOverview } from "./hooks";
import { OverviewCard } from "./OverviewCard";
import { ScreenSharing } from "./ScreenSharing";
import { useTranslation } from "./translation";

import Styles from "./OverviewTab.module.css";

const $ = Theme.classNames;

export interface OverviewTabProps {
  className?: string;
  /** Code of the class room. */
  classroom: string;
  /** Called with the name of the tab where the content of a card can be edited. */
  onEdit(this: void, tab: "activity" | "productions" | "students" | "notes"): void;
}

/**
 * Summary of a class room, with buttons leading to the tabs where each part can be edited.
 */
export function OverviewTab({ className, classroom, onEdit }: OverviewTabProps) {
  const tr = useTranslation();
  const { written, seats, notes } = useOverview(classroom);

  return (
    <div className={$.join(className, Styles.overviewTab)}>
      <OverviewCard inline title={tr.activity} onEdit={() => onEdit("activity")}>
        <CurrentActivity classroom={classroom} />
      </OverviewCard>
      <ScreenSharing classroom={classroom} />
      <OverviewCard
        inline
        title={tr.productions}
        error={written.error}
        onEdit={() => onEdit("productions")}
      >
        {written.isLoading && <ViewSpinner padding={0} />}
        {written.data && tr.productionsCount$(String(written.data.items.length))}
      </OverviewCard>
      <OverviewCard
        inline
        title={tr.students}
        error={seats.error}
        onEdit={() => onEdit("students")}
      >
        {seats.isLoading && <ViewSpinner padding={0} />}
        {seats.data && tr.seats$(String(seats.data.seats.length), String(seats.data.maxStudents))}
      </OverviewCard>
      <OverviewCard title={tr.notes} error={notes.error} onEdit={() => onEdit("notes")}>
        {notes.isLoading && <ViewSpinner padding={0} />}
        {notes.data?.trim() === "" && <em>{tr.noNotes}</em>}
        {notes.data?.trim() && <Md value={notes.data} />}
      </OverviewCard>
    </div>
  );
}
