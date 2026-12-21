import { IconBook, IconPlay, IconStar, Theme } from "@tolokoban/ui";

import { HumanSize } from "@/components/HumanSize";
import { UiActionDelete } from "@/components/UiActionDelete";
import { UiButton } from "@/components/UiButton";
import { WrittenTimer } from "@/components/WrittenTimer";
import { WrittenClassroomItem } from "@/service/calls/written";

import { DragHandle, DragHandleEvents } from "./DragHandle";
import { useWrittenRow } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./WrittenRow.module.css";

const $ = Theme.classNames;

export interface WrittenRowProps {
  className?: string;
  /** Code of the class room. */
  classroom: string;
  item: WrittenClassroomItem;
  /** UNIX timestamp (seconds) of the server when `item` has been fetched. */
  now: number;
  /** Is it the current activity of the class room? */
  active: boolean;
  /** Events of the handle used to reorder the list. */
  handle: DragHandleEvents;
  /** Is this row being dragged? */
  dragging: boolean;
}

/**
 * A written production assigned to a class room.
 */
export function WrittenRow({
  className,
  classroom,
  item,
  now,
  active,
  handle,
  dragging,
}: WrittenRowProps) {
  const tr = useTranslation();
  const row = useWrittenRow(classroom, item);

  return (
    <li
      className={$.join(
        className,
        Styles.writtenRow,
        active && Styles.active,
        dragging && Styles.dragging,
      )}
    >
      <DragHandle {...handle} />
      <div>
        <a href={row.studentUrl} title={tr.preview}>
          {item.name}
        </a>
        <div>
          <WrittenTimer size="small" timer={item.timer} now={now} />
          <span>
            {tr.files$(String(item.count))} • <HumanSize bytes={item.size} />
          </span>
          <span className={Styles.actions}>
            {active ? (
              <span className={Styles.current} title={tr.active}>
                <IconStar /> {tr.activeLabel}
              </span>
            ) : (
              <span title={tr.activate}>
                <UiButton icon={IconPlay} waiting={row.isActivating} onClick={row.activate}>
                  {tr.activateLabel}
                </UiButton>
              </span>
            )}
            <span title={tr.results}>
              <UiButton icon={IconBook} onClick={row.resultsUrl}>
                {tr.resultsLabel}
              </UiButton>
            </span>
            <UiActionDelete
              label={tr.unassignLabel}
              confirm={tr.unassignConfirm$(item.name)}
              waiting={row.isUnassigning}
              onDelete={row.unassign}
            />
          </span>
        </div>
      </div>
    </li>
  );
}
