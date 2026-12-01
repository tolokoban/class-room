import { IconChevronDown, IconChevronRight, Theme, ViewChip } from "@tolokoban/ui";

import { AccessItem } from "@/service/calls/access";

import { AccessDetails } from "./AccessDetails";
import { useAccessRow } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./AccessRow.module.css";

const $ = Theme.classNames;

export interface AccessRowProps {
  className?: string;
  item: AccessItem;
}

/**
 * Expandable card of a temporary access of the teacher.
 * Collapsed, it only shows the title, the name of the activity,
 * and a chip if the access has expired.
 */
export function AccessRow({ className, item }: AccessRowProps) {
  const tr = useTranslation();
  const row = useAccessRow(item);

  return (
    <article className={$.join(className, Styles.accessRow, row.expired && Styles.expired)}>
      <button
        type="button"
        aria-expanded={row.expanded}
        aria-label={row.expanded ? tr.collapse : tr.expand}
        onClick={row.toggle}
      >
        {row.expanded ? <IconChevronDown /> : <IconChevronRight />}
        <div>
          <strong>{item.title}</strong> <span>({row.activityTitle})</span>
        </div>
        {row.expired && <ViewChip label={tr.expiredChip} color="error" />}
      </button>
      {row.expanded && <AccessDetails item={item} />}
    </article>
  );
}
