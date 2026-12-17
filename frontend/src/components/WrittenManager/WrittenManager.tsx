import { Theme } from "@tolokoban/ui";

import { useWrittenManager } from "./hooks";
import { WrittenEditor } from "./WrittenEditor";
import { WrittenList } from "./WrittenList";

import Styles from "./WrittenManager.module.css";

const $ = Theme.classNames;

export interface WrittenManagerProps {
  className?: string;
  /** ID of the written production to select first, or `null` to create a new one. */
  initial?: number | null;
  /** If `true`, there is only one column: the editor is below the list. */
  compact?: boolean;
}

/**
 * List and editor of the written productions of the teacher (for all the class rooms).
 */
export function WrittenManager({
  className,
  initial = null,
  compact = false,
}: WrittenManagerProps) {
  const manager = useWrittenManager(initial);

  return (
    <div className={$.join(className, Styles.writtenManager, compact && Styles.compact)}>
      <WrittenList
        items={manager.data}
        isLoading={manager.isLoading}
        error={manager.error}
        selected={manager.selected}
        onSelect={manager.select}
      />
      {!manager.isLoading && (
        <WrittenEditor
          key={manager.editorKey}
          item={manager.item}
          onSaved={manager.select}
          onDeleted={() => manager.select(null)}
        />
      )}
    </div>
  );
}
