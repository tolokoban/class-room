import React from "react";

import { Notif } from "@/components/Notification";
import { AccessItem } from "@/service/calls/access";
import { useServiceAccessPassword } from "@/service/hooks/access";
import { useApiErrorTranslator } from "@/service/hooks/apiError";

import { useTranslation } from "./translation";

/**
 * State of the form changing the password of `item`.
 * The field is emptied once the password has been changed.
 */
export function useAccessPassword(item: AccessItem) {
  const tr = useTranslation();
  const translateError = useApiErrorTranslator();
  const service = useServiceAccessPassword();
  const [password, setPassword] = React.useState("");
  const submit = () => {
    if (service.isPending || password === "") return;

    service
      .mutate({ id: item.id, password })
      .then(() => {
        setPassword("");
        Notif.info(tr.changed$(item.title));
      })
      .catch((error: unknown) => Notif.error(translateError(error)));
  };

  return { password, setPassword, isPending: service.isPending, submit };
}
