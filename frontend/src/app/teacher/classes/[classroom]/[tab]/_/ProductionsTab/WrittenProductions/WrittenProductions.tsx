import { IconDelete, Theme, ViewSpinner } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";
import { getWrittenActivityCode } from "@/service/calls/written";

import { AssignWritten } from "./AssignWritten";
import { useWrittenProductions } from "./hooks";
import { useTranslation } from "./translation";
import { WrittenRow } from "./WrittenRow";

import Styles from "./WrittenProductions.module.css";

const $ = Theme.classNames;

export interface WrittenProductionsProps {
  className?: string;
  /** Code of the class room. */
  classroom: string;
}

/**
 * The written productions assigned to a class room.
 */
export function WrittenProductions({ className, classroom }: WrittenProductionsProps) {
  const tr = useTranslation();
  const section = useWrittenProductions(classroom);

  return (
    <section className={$.join(className, Styles.writtenProductions)}>
      <header>{tr.title}</header>
      <div>
        {section.isLoading && <ViewSpinner />}
        {section.error && <div className={Styles.error}>{section.error.message}</div>}
        {section.data && section.items.length === 0 && <em>{tr.empty}</em>}
        {section.items.length > 0 && (
          <ul ref={section.drag.listRef}>
            {section.items.map((item) => (
              <WrittenRow
                key={item.id}
                classroom={classroom}
                item={item}
                now={section.data?.now ?? 0}
                active={section.currentActivity === getWrittenActivityCode(item.id)}
                handle={section.drag.handle(item.id)}
                dragging={section.drag.draggedId === item.id}
              />
            ))}
          </ul>
        )}
        {section.items.length > 0 && <div className={Styles.total}>{section.total}</div>}
      </div>
      <AssignWritten classroom={classroom} assigned={section.items.map((item) => item.id)} />
      <footer>
        <UiButton
          variant="text"
          color="error"
          icon={IconDelete}
          enabled={section.hasFiles}
          waiting={section.isDeleting}
          onClick={section.deleteAll}
        >
          {tr.deleteAll}
        </UiButton>
      </footer>
    </section>
  );
}
