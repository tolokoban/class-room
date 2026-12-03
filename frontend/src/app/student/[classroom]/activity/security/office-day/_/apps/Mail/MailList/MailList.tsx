import { Theme } from "@tolokoban/ui";

import { formatClock } from "../../../engine/clock";
import { useTranslation } from "../../../translation";
import type { VisibleFolder } from "../hooks";
import { useMailItems } from "./hooks";

import App from "../../app.module.css";
import Styles from "./MailList.module.css";

const $ = Theme.classNames;

export interface MailListProps {
  className?: string;
  folder: VisibleFolder;
  selected?: string;
  onSelect(id: string): void;
}

/**
 * The emails of a folder, the most recent first. Unread ones are in bold.
 */
export function MailList({ className, folder, selected, onSelect }: MailListProps) {
  const tr = useTranslation();
  const items = useMailItems(folder);

  return (
    <div className={$.join(className, Styles.mailList)}>
      {items.length === 0 && <p className={App.empty}>{tr.mailEmptyFolder}</p>}
      <ul className={App.list}>
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={$.join(item.id === selected && App.selected, !item.read && Styles.unread)}
              onClick={() => onSelect(item.id)}
            >
              <div>
                <span>{item.from}</span>
                <small>{formatClock(item.at)}</small>
              </div>
              <span>{item.subject}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
