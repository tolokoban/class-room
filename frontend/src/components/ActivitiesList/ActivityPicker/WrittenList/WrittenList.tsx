import { Theme, ViewSpinner } from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";
import { useServiceWrittenList } from "@/service/hooks/written";

import { useTranslation } from "./translation";

import Styles from "./WrittenList.module.css";

const $ = Theme.classNames;

export interface WrittenListProps {
  className?: string;
  /** Code of the selected activity. */
  value: string;
  /** @param code For instance `written/12`. */
  onChange(this: void, code: string): void;
}

/** Choice of a written production of the current teacher. */
export function WrittenList({ className, value, onChange }: WrittenListProps) {
  const tr = useTranslation();
  const { isLoading, error, data } = useServiceWrittenList();

  return (
    <div className={$.join(className, Styles.writtenList)}>
      {isLoading && <ViewSpinner />}
      {error && <p>{error.message}</p>}
      {data?.length === 0 && <em>{tr.empty}</em>}
      {data?.map(({ id, name }) => {
        const code = `written/${id}`;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={code === value}
            className={$.join(code === value && Styles.selected)}
            onClick={() => onChange(code)}
          >
            <FileIcon kind="document" />
            <span>{name}</span>
          </button>
        );
      })}
    </div>
  );
}
