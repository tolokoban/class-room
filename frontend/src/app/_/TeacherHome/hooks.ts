import React from "react";

import { goto } from "@/app/routes";
import { Notif } from "@/components/Notification";
import { isDemoUser } from "@/service/demo/user";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { useServiceClassAdd } from "@/service/hooks/class";
import { State } from "@/state";

import { useTranslation } from "./translation";

export function useTeacherHome() {
  const tr = useTranslation();
  const user = State.user.useValue();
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
        goto("/teacher/[classroom]/home", value);
      })
      .catch((error: unknown) => Notif.error(translateError(error)));
  };

  return {
    name,
    setName,
    maxStudents,
    setMaxStudents,
    refName,
    isPending: service.isPending,
    add,
    /** The temporary accesses of the "Demo Teacher" would only work in their browser. */
    canShare: !isDemoUser(user),
  };
}
