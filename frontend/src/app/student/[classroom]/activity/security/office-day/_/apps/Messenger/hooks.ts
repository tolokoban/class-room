import React from "react";

import { useRuntime } from "../../context";
import { CONTACTS } from "../../company/contacts";
import type { OsWindow } from "../../engine/runtime";

/** @returns The visible contacts and the selected one (the target of the window first). */
export function useMessenger(win: OsWindow) {
  const runtime = useRuntime();
  const chats = runtime.result?.world.chats ?? {};
  const [selected, setSelected] = React.useState<string | undefined>(win.target);
  React.useEffect(() => {
    if (win.target) setSelected(win.target);
  }, [win.target]);
  return {
    contacts: CONTACTS.filter((contact) => !contact.hidden || chats[contact.id]),
    selected,
    setSelected,
    isPending: (contact: string) => runtime.isPending(`chat:${contact}`),
  };
}
