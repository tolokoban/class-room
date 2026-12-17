import { IconShare, IconStop, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import { OverviewCard } from "../OverviewCard";
import { useScreenSharing } from "./hooks";
import { useTranslation } from "./translation";

export interface ScreenSharingProps {
  className?: string;
  /** Code of the class room. */
  classroom: string;
}

/**
 * Tells if the teacher is sharing their screen with the class room, with buttons to start it
 * or to stop it. The sharing itself lives in its control tab, opened (or focused) from here.
 */
export function ScreenSharing({ className, classroom }: ScreenSharingProps) {
  const tr = useTranslation();
  const sharing = useScreenSharing(classroom);

  if (sharing.hidden) return null;

  return (
    <OverviewCard
      className={className}
      inline
      title={tr.title}
      buttons={
        <>
          {sharing.active && (
            <ViewTooltip attach="top-right" content={tr.stop}>
              <ViewFloatingButton
                size="S"
                color="error"
                icon={IconStop}
                enabled={!sharing.isStopping}
                onClick={sharing.stop}
              />
            </ViewTooltip>
          )}
          <ViewTooltip attach="top-right" content={sharing.active ? tr.open : tr.start}>
            <ViewFloatingButton
              size="S"
              icon={IconShare}
              enabled={!sharing.isLoading}
              onClick={sharing.open}
            />
          </ViewTooltip>
        </>
      }
    >
      {sharing.active ? <strong>{tr.active}</strong> : <em>{tr.inactive}</em>}
    </OverviewCard>
  );
}
