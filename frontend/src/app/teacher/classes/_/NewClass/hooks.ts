import React from "react";

import { goto } from "@/app/routes";
import { Notif } from "@/components/Notification";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { useServiceClassAdd } from "@/service/hooks/class";

import { useTranslation } from "../../translation";

/** Characters allowed in the name of a class (it is also its code, used in the URLs). */
export const RX_CLASS_NAME = /^[a-z0-9_.-]+$/i;

/**
 * State of the form creating a class. Once created, the class is selected.
 * `add()` only rejects an empty name: check `valid` before calling it.
 */
export function useNewClass() {
  const tr = useTranslation();
  const service = useServiceClassAdd();
  const translateError = useApiErrorTranslator();
  const [name, setName] = React.useState("");
  const [maxStudents, setMaxStudents] = React.useState(24);
  const refName = React.useRef<HTMLInputElement>(null);
  const add = () => {
    if (service.isPending) return;

    const value = name.trim();
    if (value === "") {
      Notif.error(tr.nameEmpty);
      refName.current?.focus();
      return;
    }
    service
      // The name is also the code the students will type to join the class.
      .mutate({ code: value, name: value, maxStudents })
      .then(() => {
        setName("");
        Notif.info(tr.created$(value));
        goto("/teacher/classes/[classroom]/[tab]", value, "overview");
      })
      .catch((error: unknown) => Notif.error(translateError(error)));
  };

  return {
    name,
    setName,
    maxStudents,
    setMaxStudents,
    refName,
    valid: RX_CLASS_NAME.test(name),
    isPending: service.isPending,
    add,
  };
}
