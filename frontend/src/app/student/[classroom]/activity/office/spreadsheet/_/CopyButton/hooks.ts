import { type Cells } from "../Sheet/engine/address";
import { type SheetFormat } from "../Sheet/engine/format";
import { exerciseCode } from "../exercise-code";
import { useTranslation } from "./translation";
import { Notif } from "@/components/Notification";
import { isTeacher, State } from "@/state";

export function useCopyButton(cells: Cells, format?: SheetFormat) {
  const tr = useTranslation();
  const user = State.user.useValue();
  return {
    tr,
    visible: isTeacher(user),
    handleCopy() {
      navigator.clipboard
        .writeText(exerciseCode(cells, format))
        .then(() => Notif.info(tr.copied))
        .catch(() => Notif.error(tr.copyFailed));
    },
  };
}
