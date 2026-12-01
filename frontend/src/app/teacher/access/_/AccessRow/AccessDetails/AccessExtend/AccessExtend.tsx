import { IconHistory, Theme, ViewButton, ViewInputNumber } from "@tolokoban/ui";

import { AccessItem } from "@/service/calls/access";

import { useAccessExtend } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./AccessExtend.module.css";

const $ = Theme.classNames;

export interface AccessExtendProps {
  className?: string;
  item: AccessItem;
}

/**
 * Set the expiration of a temporary access to a number of days from now.
 */
export function AccessExtend({ className, item }: AccessExtendProps) {
  const tr = useTranslation();
  const form = useAccessExtend(item);

  return (
    <div className={$.join(className, Styles.accessExtend)}>
      <ViewInputNumber
        label={tr.days}
        min={1}
        max={365}
        value={form.days}
        onChange={form.setDays}
      />
      <ViewButton icon={IconHistory} waiting={form.isPending} onClick={form.submit}>
        {tr.extend}
      </ViewButton>
    </div>
  );
}
