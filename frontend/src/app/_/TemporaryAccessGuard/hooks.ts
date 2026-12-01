import React from "react";

import { useRouteContext } from "@/app/routes";
import { Notif } from "@/components/Notification";
import { API } from "@/service/calls";
import { ApiError } from "@/service/calls/service";
import { endTemporaryAccess, isPathAllowedInTemporaryAccess } from "@/service/temporary-access";
import { State } from "@/state";

import { useTranslation } from "./translation";

/** Delay between two checks of the access on the backend (it can be deleted or extended). */
const CHECK_INTERVAL_MS = 60 * 1000;

/**
 * See `TemporaryAccessGuard`.
 */
export function useTemporaryAccessGuard() {
  const tr = useTranslation();
  const access = State.temporaryAccess.useValue();
  const context = useRouteContext();
  const path = context?.path ?? null;
  const activity = access?.activity ?? null;
  React.useEffect(() => {
    if (activity === null || path === null) return;
    if (isPathAllowedInTemporaryAccess(path, activity)) return;

    Notif.info(tr.left);
    endTemporaryAccess();
    // `tr` changes when the translation is loaded: it must not trigger the effect.
  }, [activity, path]);
  const id = access?.id ?? null;
  React.useEffect(() => {
    if (id === null) return;

    const expire = () => {
      Notif.warn(tr.expired);
      endTemporaryAccess();
    };
    const check = () => {
      if (isExpiredLocally()) {
        expire();
        return;
      }
      checkOnBackend(id).then((alive) => {
        if (!alive) expire();
      });
    };
    check();
    const timer = globalThis.setInterval(check, CHECK_INTERVAL_MS);
    return () => globalThis.clearInterval(timer);
  }, [id]);
}

/** @returns `true` if the expiration of the current access has passed. */
function isExpiredLocally(): boolean {
  const access = State.temporaryAccess.value;
  return access !== null && access.expiration * 1000 <= Date.now();
}

/**
 * Ask the backend if the access still exists and has not expired.
 * The new expiration is remembered (the teacher can extend the access).
 * @returns `false` only if the backend says the access is not valid anymore:
 * a network error is ignored (we will try again at the next check).
 */
async function checkOnBackend(id: string): Promise<boolean> {
  try {
    const expiration = await API.access.check({ id });
    const access = State.temporaryAccess.value;
    if (access?.id === id && access.expiration !== expiration) {
      State.temporaryAccess.value = { ...access, expiration };
    }
    return true;
  } catch (error) {
    return !(
      error instanceof ApiError &&
      (error.code === ApiError.ACCESS_CHECK_NOT_FOUND ||
        error.code === ApiError.ACCESS_CHECK_EXPIRED ||
        error.code === ApiError.ACCESS_CHECK_INVALID_INPUT)
    );
  }
}
