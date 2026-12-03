import { Theme, ViewButton, ViewTooltip } from "@tolokoban/ui";

import { type SheetController } from "../../hooks";
import { useMergeButton } from "./hooks";
import { MergeIcon } from "./MergeIcon";

import Styles from "./MergeButton.module.css";

const $ = Theme.classNames;

export interface MergeButtonProps {
  className?: string;
  sheet: SheetController;
}

/**
 * Merge the selected cells, or unmerge them if the selection is exactly a merged range
 * (the button then looks pressed). Disabled when only one cell is selected.
 */
export function MergeButton({ className, sheet }: MergeButtonProps) {
  const { tooltip, action, handleClick } = useMergeButton(sheet);
  return (
    <ViewTooltip className={$.join(className, Styles.mergeButton)} content={tooltip}>
      <ViewButton
        variant={action === "unmerge" ? "filled" : "outlined"}
        color="primary-5"
        enabled={action !== "none"}
        onClick={handleClick}
      >
        <MergeIcon />
      </ViewButton>
    </ViewTooltip>
  );
}
