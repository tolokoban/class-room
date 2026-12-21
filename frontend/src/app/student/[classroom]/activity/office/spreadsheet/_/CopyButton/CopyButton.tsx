import { Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { type Cells } from "../Sheet/engine/address";
import { type SheetFormat } from "../Sheet/engine/format";
import { useCopyButton } from "./hooks";

import Styles from "./CopyButton.module.css";

const $ = Theme.classNames;

export interface CopyButtonProps {
  className?: string;
  cells: Cells;
  format?: SheetFormat;
}

/**
 * Teachers only: copy the sheet to the clipboard, in the format of `exercises.ts`.
 */
export function CopyButton({ className, cells, format }: CopyButtonProps) {
  const { tr, visible, handleCopy } = useCopyButton(cells, format);
  if (!visible) return null;

  return (
    <UiButton
      className={$.join(className, Styles.copyButton)}
      color="tertiary-5"
      onClick={handleCopy}
    >
      {tr.copy}
    </UiButton>
  );
}
