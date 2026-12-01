import { Theme } from "@tolokoban/ui";

import { AccessLink } from "@/components/AccessLink";
import { UiActionDelete } from "@/components/UiActionDelete";
import { AccessItem } from "@/service/calls/access";

import { AccessExtend } from "./AccessExtend";
import { AccessPassword } from "./AccessPassword";
import { useAccessDetails } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./AccessDetails.module.css";

const $ = Theme.classNames;

export interface AccessDetailsProps {
  className?: string;
  item: AccessItem;
}

/**
 * Content of an expanded card of temporary access: its activity, its expiration,
 * its link, and the actions to extend it, change its password or delete it.
 */
export function AccessDetails({ className, item }: AccessDetailsProps) {
  const tr = useTranslation();
  const details = useAccessDetails(item);

  return (
    <div className={$.join(className, Styles.accessDetails)}>
      <header>
        <div>
          <div>{tr.activity$(details.activityTitle)}</div>
          <div>
            {details.expired
              ? tr.expired$(details.expirationText)
              : tr.expires$(details.expirationText)}
          </div>
        </div>
        <UiActionDelete
          confirm={tr.deleteConfirm}
          waiting={details.isDeleting}
          onDelete={details.remove}
        />
      </header>
      <AccessLink id={item.id} />
      <footer>
        <AccessExtend item={item} />
        <AccessPassword item={item} />
      </footer>
    </div>
  );
}
