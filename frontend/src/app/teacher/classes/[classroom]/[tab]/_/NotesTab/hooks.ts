import React from "react";

import { Notif } from "@/components/Notification";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { useServiceFileNotes, useServiceFileNotesSet } from "@/service/hooks/file";

import { useTranslation } from "./translation";

/**
 * Saved notes of a class room, and their draft.
 * Beware: the draft is only read once, so the component must be remounted for another class room.
 */
export function useNotesTab(classroom: string) {
  const tr = useTranslation();
  const server = useServiceFileNotes(classroom);
  const service = useServiceFileNotesSet();
  const translateError = useApiErrorTranslator();
  const storageKey = `classroom-notes/${classroom}`;
  /** Not saved on the server yet (`null` if there is no draft). */
  const [draft, setDraft] = React.useState<string | null>(() => readSessionStorage(storageKey));
  const content = draft ?? server.data ?? "";

  const update = (value: string) => {
    setDraft(value);
    writeSessionStorage(storageKey, value);
  };
  const save = () => {
    service
      .mutate({ classroomCode: classroom, content })
      .then(() => {
        setDraft(null);
        writeSessionStorage(storageKey, null);
        Notif.info(tr.saved);
      })
      .catch((error: unknown) => Notif.error(translateError(error)));
  };

  return {
    isLoading: server.isLoading,
    error: server.error,
    isPending: service.isPending,
    isModified: draft !== null && draft !== server.data,
    content,
    update,
    save,
  };
}

/** @returns The stored value, or `null` if there is none (or if the storage is not available). */
function readSessionStorage(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Store `value`, or remove the key if it is `null`. Errors are only logged. */
function writeSessionStorage(key: string, value: string | null) {
  try {
    if (value === null) window.sessionStorage.removeItem(key);
    else window.sessionStorage.setItem(key, value);
  } catch (ex) {
    console.error(`Unable to store "${key}" in the session storage:`, ex);
  }
}
