import React from "react";

import { useRouteParamAsString } from "@/app/routes";
import { Notif } from "@/components/Notification";
import { API } from "@/service/calls";
import { ApiError } from "@/service/calls/service";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import {
  getTemporaryAccessPath,
  startTemporaryAccess,
  STUDENT_NICKNAME,
} from "@/service/temporary-access";
import { State } from "@/state";

/**
 * * `checking`: we are asking the backend if the access exists and has not expired.
 * * `invalid`: it does not exist, it has expired, or the backend is unreachable (see `message`).
 * * `password`: the access is valid, we ask for its password.
 */
export type AccessPageStatus = "checking" | "invalid" | "password";

/**
 * State of the page `#/access/[access]`.
 */
export function useAccessPage() {
  // `goto()` only accepts generic routes: the paths of the activity are set in the hash directly.
  const id = useRouteParamAsString("access");
  const translateError = useApiErrorTranslator();
  const [status, setStatus] = React.useState<AccessPageStatus>("checking");
  const [message, setMessage] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [isPending, setPending] = React.useState(false);
  React.useEffect(() => {
    // This access is already open in this tab (page reloaded, or link clicked again).
    const current = State.temporaryAccess.value;
    if (current?.id === id && State.user.value === STUDENT_NICKNAME) {
      globalThis.location.hash = `#${getTemporaryAccessPath(current.activity)}`;
      return;
    }

    setStatus("checking");
    API.access
      .check({ id })
      .then(() => setStatus("password"))
      .catch((error: unknown) => {
        setMessage(translateError(error).message);
        setStatus("invalid");
      });
    // `translateError` changes at each render: it must not trigger the effect.
  }, [id]);
  const submit = () => {
    if (isPending || password === "") return;

    setPending(true);
    startTemporaryAccess(id, password)
      .then((path) => {
        globalThis.location.hash = `#${path}`;
      })
      .catch((error: unknown) => {
        const translated = translateError(error);
        if (isFatal(translated)) {
          setMessage(translated.message);
          setStatus("invalid");
        } else {
          Notif.error(translated.message);
          setPassword("");
        }
      })
      .finally(() => setPending(false));
  };

  return { status, message, password, setPassword, isPending, submit };
}

/**
 * @returns `true` if asking the password again is useless:
 * the access has been deleted or has expired in the meantime.
 */
function isFatal(error: ApiError): boolean {
  return (
    error.code === ApiError.ACCESS_OPEN_NOT_FOUND || error.code === ApiError.ACCESS_OPEN_EXPIRED
  );
}
