import React from "react";

import { Notif } from "@/components/Notification";
import { AccessItem } from "@/service/calls/access";
import { useServiceAccessExtend } from "@/service/hooks/access";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { State } from "@/state";
import { formatTimestamp } from "@/utils/date";

import { useTranslation } from "./translation";

/** Default number of days when extending an access. */
const DEFAULT_DAYS = 7;

/**
 * State of the form setting the expiration of `item` to a number of days from now.
 */
export function useAccessExtend(item: AccessItem) {
  const tr = useTranslation();
  const language = State.language.useValue();
  const translateError = useApiErrorTranslator();
  const service = useServiceAccessExtend();
  const [days, setDays] = React.useState(DEFAULT_DAYS);
  const submit = () => {
    if (service.isPending) return;

    service
      .mutate({ id: item.id, days })
      .then((expiration) => Notif.info(tr.extended$(formatTimestamp(expiration, language))))
      .catch((error: unknown) => Notif.error(translateError(error)));
  };

  return { days, setDays, isPending: service.isPending, submit };
}
