import {
  IconExternalLink,
  IconPlay,
  IconStop,
  Theme,
  ViewFloatingButton,
  ViewTooltip,
} from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useBroadcastButton } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./BroadcastButton.module.css";

const $ = Theme.classNames;

export interface BroadcastButtonProps {
  className?: string;
  presentationId: number;
}

/**
 * "Play" lets the teacher pick a class room, to broadcast the slideshow to its students.
 * During the broadcast, "Stop" ends it, and the name of the class room reopens the
 * tab that controls the slideshow.
 */
export function BroadcastButton({ className, presentationId }: BroadcastButtonProps) {
  const tr = useTranslation();
  const broadcast = useBroadcastButton(presentationId);
  const isLive = broadcast.rooms.length > 0;

  return (
    <div className={$.join(className, Styles.broadcastButton)}>
      <ViewTooltip content={isLive ? tr.stop : tr.start}>
        <ViewFloatingButton
          size="S"
          icon={isLive ? IconStop : IconPlay}
          color={isLive ? "error" : undefined}
          enabled={!broadcast.isPending}
          onClick={isLive ? () => void broadcast.stop() : broadcast.pick}
        />
      </ViewTooltip>
      {broadcast.rooms.map((room) => (
        <ViewTooltip key={room.id} content={tr.open}>
          <UiButton variant="text" icon={IconExternalLink} onClick={() => broadcast.open(room)}>
            {room.name}
          </UiButton>
        </ViewTooltip>
      ))}
      {broadcast.dialog}
    </div>
  );
}
