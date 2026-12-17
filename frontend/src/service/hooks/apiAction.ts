import { Notif } from "@/components/Notification";

import { useApiErrorTranslator } from "./apiError";

/**
 * @returns A function running an action that calls the API: errors are notified (translated),
 * and the result says if it succeeded.
 */
export function useApiAction() {
  const translateError = useApiErrorTranslator();
  return async (action: () => Promise<unknown>): Promise<boolean> => {
    try {
      await action();
      return true;
    } catch (error) {
      Notif.error(translateError(error).message);
      return false;
    }
  };
}
