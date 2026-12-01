import { IconCopy, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import { useAccessLink } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./AccessLink.module.css";

const $ = Theme.classNames;

export interface AccessLinkProps {
  className?: string;
  /** Field `id` of table `access`. */
  id: string;
}

/**
 * The link of a temporary access (`#/access/{id}`), with a button to copy it.
 */
export function AccessLink({ className, id }: AccessLinkProps) {
  const tr = useTranslation();
  const link = useAccessLink(id);

  return (
    <div className={$.join(className, Styles.accessLink)}>
      <code>{link.url}</code>
      <ViewTooltip content={tr.copy} attach="top-right">
        <span aria-label={tr.copy}>
          <ViewFloatingButton size="S" icon={IconCopy} onClick={link.copy} />
        </span>
      </ViewTooltip>
    </div>
  );
}
