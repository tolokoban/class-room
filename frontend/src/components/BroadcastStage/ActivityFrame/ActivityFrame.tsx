import { Theme } from "@tolokoban/ui";

import { ActivityCard } from "@/components/SlidePreview";
import { getActivityStartCode, getStudentActivityPath } from "@/utils/activity";

import Styles from "./ActivityFrame.module.css";

const $ = Theme.classNames;

export interface ActivityFrameProps {
  className?: string;
  /** Code of the class room the presentation is broadcast to. */
  classroom: string;
  /** Code of the activity, or "" if the teacher has not chosen it yet. */
  code: string;
}

/**
 * The real page of an activity, for an activity slide: the student's page of the activity
 * in a frame (displayed without header, see `isEmbedded()`). The students can do
 * the activity, and their results are saved as usual.
 * If the activity does not exist (anymore), or has not been chosen, its card tells it.
 */
export function ActivityFrame({ className, classroom, code }: ActivityFrameProps) {
  // A paged activity starts at its first page.
  const path = code ? getStudentActivityPath(classroom, getActivityStartCode(code)) : null;
  if (!path) return <ActivityCard className={className} code={code} />;

  const { origin, pathname } = globalThis.location;
  return (
    <iframe
      className={$.join(className, Styles.activityFrame)}
      src={`${origin}${pathname}#${path}`}
      title={code}
    />
  );
}
