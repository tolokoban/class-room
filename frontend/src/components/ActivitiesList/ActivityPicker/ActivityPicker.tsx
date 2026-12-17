import { Theme } from "@tolokoban/ui";

import { ActivityNode } from "../ActivityNode";
import { useActivityPicker } from "./hooks";
import { useTranslation } from "./translation";
import { WrittenList } from "./WrittenList";

import Styles from "./ActivityPicker.module.css";

const $ = Theme.classNames;

export interface ActivityPickerProps {
  className?: string;
  /** Code of the selected activity (`AI/RAG`, `written/12`…), or "" if there is none. */
  value: string;
  onChange(this: void, code: string): void;
}

/**
 * Choice of an activity, without any class room: all the activities, except the ones that have
 * their own pages (see `isPagedActivity()`), and the written productions of the current teacher.
 */
export function ActivityPicker({ className, value, onChange }: ActivityPickerProps) {
  const tr = useTranslation();
  const { activities, tree } = useActivityPicker(value);

  return (
    <nav className={$.join(className, Styles.activityPicker)}>
      <ul role="tree">
        {activities.map((activity) => (
          <ActivityNode
            key={activity[0]}
            activity={activity}
            path={[]}
            tree={tree}
            selected={value}
            onSelect={({ code }) => onChange(code)}
          />
        ))}
      </ul>
      <h3>{tr.written}</h3>
      <WrittenList value={value} onChange={onChange} />
    </nav>
  );
}
