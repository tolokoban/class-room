import React from "react";

import { useAutocomplete } from "../Autocomplete";
import { type SheetController } from "../hooks";
import { useTranslation } from "../translation";
import { isTeacher, State } from "@/state";

/**
 * State of the formula bar.
 * When the formulas are hidden, a teacher can click on the "guess this formula" message
 * to reveal the formula of the active cell (to help a stuck student).
 * The formula is hidden again as soon as another cell becomes active.
 */
export function useFormulaBar(sheet: SheetController, hideFormulas: boolean) {
  const tr = useTranslation();
  const autocomplete = useAutocomplete(sheet);
  const user = State.user.useValue();
  /** Key of the cell whose formula has been revealed by the teacher. */
  const [revealedKey, setRevealedKey] = React.useState<string | null>(null);
  const canReveal = isTeacher(user);
  const hidden =
    hideFormulas &&
    revealedKey !== sheet.activeKey &&
    (sheet.cells[sheet.activeKey] ?? "").startsWith("=");
  return {
    tr,
    autocomplete,
    hidden,
    canReveal,
    handleReveal() {
      if (canReveal) setRevealedKey(sheet.activeKey);
    },
  };
}
