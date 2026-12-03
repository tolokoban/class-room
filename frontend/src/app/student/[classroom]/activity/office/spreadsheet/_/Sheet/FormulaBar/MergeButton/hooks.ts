import { getMergeAction, mergeLosesContent } from "../../engine/format";
import { type SheetController } from "../../hooks";
import { useTranslation } from "./translation";
import { useConfirm } from "@/components/Confirm";

/**
 * State and click handler of the merge button.
 * Before merging cells that are not empty (except the top-left one), ask for a confirmation,
 * because their contents are deleted (like Excel and LibreOffice Calc do).
 */
export function useMergeButton(sheet: SheetController) {
  const tr = useTranslation();
  const confirm = useConfirm();
  const action = getMergeAction(sheet.merges, sheet.rect);
  const tooltips = { merge: tr.merge, unmerge: tr.unmerge, none: tr.selectSeveral };
  const toggle = async () => {
    // The selection can change while the confirmation is displayed.
    const { rect } = sheet;
    if (action === "merge" && mergeLosesContent(sheet.cells, rect)) {
      const confirmed = await confirm({ title: tr.merge, content: tr.confirmLoss });
      if (!confirmed) return;
    }
    sheet.toggleMerge(rect);
  };
  return {
    action,
    tooltip: tooltips[action],
    handleClick() {
      toggle()
        .catch(console.error)
        .finally(() => sheet.focusGrid());
    },
  };
}
