import { goto, useRouteParamAsString } from "@/app/routes";
import { useConfirm } from "@/components/Confirm";
import { Notif } from "@/components/Notification";
import { ClassItem } from "@/service/calls/class";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { useServiceClassDelete } from "@/service/hooks/class";

import { useTranslation } from "../../translation";

/**
 * The class displayed in the right column (`code` is empty if there is none),
 * and the URL to display another one without changing the current tab.
 */
export function useSelection() {
  const code = useRouteParamAsString("classroom");
  const tab = useRouteParamAsString("tab", "overview");
  return {
    code,
    makeUrl: (target: string) => `#/teacher/classes/${target}/${tab}`,
  };
}

/**
 * @returns A function that deletes a class, after a confirmation.
 * If this class is the selected one, its details are closed.
 */
export function useClassDelete() {
  const selected = useRouteParamAsString("classroom");
  const tr = useTranslation();
  const confirm = useConfirm();
  const service = useServiceClassDelete();
  const translateError = useApiErrorTranslator();

  return async (classroom: ClassItem) => {
    if (service.isPending) return;

    const confirmed = await confirm({ content: tr.deleteConfirm, accent: true });
    if (!confirmed) return;

    service
      .mutate({ id: classroom.id })
      .then(() => {
        Notif.info(tr.deleted$(classroom.name));
        if (classroom.code === selected) goto("/teacher/classes");
      })
      .catch((error: unknown) => Notif.error(translateError(error)));
  };
}
