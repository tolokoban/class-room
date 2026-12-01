import React from "react";

import { INFOS } from "@/components/ActivitiesList/activities";
import { Notif } from "@/components/Notification";
import { useServiceAccessAdd } from "@/service/hooks/access";
import { useApiErrorTranslator } from "@/service/hooks/apiError";

/** Default number of days of validity of a new temporary access. */
const DEFAULT_DAYS = 7;
const MAX_DAYS = 365;

/**
 * State of the form creating a temporary access to `activity`.
 * `createdId` is set once the access has been created.
 */
export function useCreateAccessDialog(activity: string) {
  const service = useServiceAccessAdd();
  const translateError = useApiErrorTranslator();
  const [title, setTitle] = React.useState("");
  const [days, setDays] = React.useState(DEFAULT_DAYS);
  const [password, setPassword] = React.useState("");
  const [createdId, setCreatedId] = React.useState<string | null>(null);
  const valid =
    title.trim() !== "" &&
    password !== "" &&
    Number.isInteger(days) &&
    days >= 1 &&
    days <= MAX_DAYS;
  const submit = () => {
    if (!valid || service.isPending) return;

    service
      .mutate({ title: title.trim(), activity, password, days })
      .then(setCreatedId)
      .catch((error: unknown) => Notif.error(translateError(error)));
  };

  return {
    activityTitle: INFOS[activity]?.title ?? activity,
    title,
    setTitle,
    days,
    setDays,
    password,
    setPassword,
    valid,
    isPending: service.isPending,
    createdId,
    submit,
  };
}
