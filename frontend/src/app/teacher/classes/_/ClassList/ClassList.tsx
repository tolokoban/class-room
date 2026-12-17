import { IconDelete, Theme, ViewSpinner } from "@tolokoban/ui";

import { useServiceClassList } from "@/service/hooks/class";

import { useTranslation } from "../../translation";
import { useClassDelete, useSelection } from "./hooks";

import Styles from "./ClassList.module.css";

const $ = Theme.classNames;

export interface ClassListProps {
  className?: string;
}

/** The classes of the teacher. Clicking one displays its details, in the current tab. */
export function ClassList({ className }: ClassListProps) {
  const tr = useTranslation();
  const { data, isLoading, error } = useServiceClassList();
  const selection = useSelection();
  const handleDelete = useClassDelete();

  return (
    <div className={$.join(className, Styles.classList)}>
      {isLoading && <ViewSpinner />}
      {error && <div className={Styles.error}>{error.message}</div>}
      {data?.length === 0 && <em>{tr.empty}</em>}
      {data && data.length > 0 && (
        <ul>
          {data.map((item) => (
            <li key={item.id} className={$.join(item.code === selection.code && Styles.selected)}>
              <a
                href={selection.makeUrl(item.code)}
                aria-current={item.code === selection.code ? "page" : undefined}
              >
                {item.name}
              </a>
              <IconDelete onClick={() => void handleDelete(item)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
