import { IconShare, Theme, ViewButton } from "@tolokoban/ui";

import { useScreenSharing } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./ScreenSharing.module.css";

const $ = Theme.classNames;

export interface ScreenSharingProps {
  className?: string;
  /** Code of the class room. */
  classroom: string;
}

/**
 * Tells if the teacher is sharing their screen with the class room,
 * and opens the control tab of the sharing (or focuses it if it is already open).
 */
export function ScreenSharing({ className, classroom }: ScreenSharingProps) {
  const tr = useTranslation();
  const sharing = useScreenSharing(classroom);

  if (sharing.hidden) return null;

  return (
    <header className={$.join(className, Styles.screenSharing)}>
      <div>{sharing.active ? <strong>{tr.active}</strong> : <em>{tr.inactive}</em>}</div>
      <ViewButton color="secondary-5" icon={IconShare} onClick={sharing.open}>
        {sharing.active ? tr.open : tr.start}
      </ViewButton>
    </header>
  );
}
