import { INFOS } from "@/components/ActivitiesList/activities";
import { Notif } from "@/components/Notification";
import { AccessItem } from "@/service/calls/access";
import { useServiceAccessDelete } from "@/service/hooks/access";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { State } from "@/state";
import { formatTimestamp } from "@/utils/date";

import { useTranslation } from "./translation";

/**
 * What the expanded card of a temporary access displays, and the action to delete it.
 */
export function useAccessDetails(item: AccessItem) {
  const tr = useTranslation();
  const language = State.language.useValue();
  const translateError = useApiErrorTranslator();
  const service = useServiceAccessDelete();
  const remove = () => {
    service
      .mutate({ id: item.id })
      .then(() => Notif.info(tr.deleted$(item.title)))
      .catch((error: unknown) => Notif.error(translateError(error)));
  };

  return {
    activityTitle: INFOS[item.activity]?.title ?? item.activity,
    expirationText: formatTimestamp(item.expiration, language),
    expired: isAccessExpired(item),
    remove,
    isDeleting: service.isPending,
  };
}

/** @returns `true` if the expiration of `item` has passed. */
export function isAccessExpired(item: AccessItem): boolean {
  return item.expiration * 1000 <= Date.now();
}
