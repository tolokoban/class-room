import React from "react";

import { goto } from "@/app/routes";
import { Notif } from "@/components/Notification";
import { API } from "@/service/calls";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { endTemporaryAccess, isTemporaryAccessMode } from "@/service/temporary-access";
import { State } from "@/state";

/** Channel used to ask the other tabs to logout too. */
const LOGOUT_CHANNEL = "class-room/logout";

export function useLogoutButton() {
  const translateError = useApiErrorTranslator();
  const [isPending, setPending] = React.useState(false);
  React.useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;

    const channel = new BroadcastChannel(LOGOUT_CHANNEL);
    // The fake student of the temporary-access mode is not concerned
    // by the logout of a user in another tab.
    channel.addEventListener("message", () => {
      if (!isTemporaryAccessMode()) disconnect();
    });
    return () => channel.close();
  }, []);
  const submit = async () => {
    if (isPending) return;

    // Nothing to tell the backend, nor the other tabs, about the fake student.
    if (isTemporaryAccessMode()) {
      endTemporaryAccess();
      return;
    }

    setPending(true);
    try {
      await API.user.logout();
    } catch (error) {
      Notif.error(translateError(error));
    } finally {
      setPending(false);
      disconnect();
      broadcastLogout();
    }
  };

  return {
    isPending,
    submit: () => void submit(),
  };
}

function disconnect() {
  State.user.value = null;
  goto("/");
}

function broadcastLogout() {
  if (typeof BroadcastChannel === "undefined") return;

  const channel = new BroadcastChannel(LOGOUT_CHANNEL);
  channel.postMessage("logout");
  channel.close();
}
