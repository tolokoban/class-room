import { IconPassword, Theme, ViewInputText } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";
import { AccessItem } from "@/service/calls/access";

import { useAccessPassword } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./AccessPassword.module.css";

const $ = Theme.classNames;

export interface AccessPasswordProps {
  className?: string;
  item: AccessItem;
}

/**
 * Change the password of a temporary access.
 * The visitors who have already opened it are not disconnected.
 */
export function AccessPassword({ className, item }: AccessPasswordProps) {
  const tr = useTranslation();
  const form = useAccessPassword(item);

  return (
    <div className={$.join(className, Styles.accessPassword)}>
      <ViewInputText
        label={tr.password}
        value={form.password}
        onChange={form.setPassword}
        onEnterKeyPressed={form.submit}
      />
      <UiButton
        icon={IconPassword}
        enabled={form.password !== ""}
        waiting={form.isPending}
        onClick={form.submit}
      >
        {tr.change}
      </UiButton>
    </div>
  );
}
