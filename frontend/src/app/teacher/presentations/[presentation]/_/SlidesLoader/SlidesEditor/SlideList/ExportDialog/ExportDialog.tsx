import { Theme, ViewDialog, ViewOptions } from "@tolokoban/ui";
import React from "react";

import { useTranslation } from "./translation";

const $ = Theme.classNames;

/** The qualities that can be chosen, in percent. */
const QUALITIES = ["100", "80", "60"];

export interface ExportDialogProps {
  className?: string;
  title: string;
  onCancel(this: void): void;
  /** @param quality From 0 to 1. */
  onExport(this: void, quality: number): void;
}

/** Asks for the quality of the exported images (100%, 80% or 60%). */
export function ExportDialog({ className, title, onCancel, onExport }: ExportDialogProps) {
  const tr = useTranslation();
  const [quality, setQuality] = React.useState("80");

  return (
    <ViewDialog
      className={$.join(className)}
      title={title}
      buttonCancel={{ children: tr.cancel, onClick: onCancel }}
      buttonValidate={{ children: tr.export, onClick: () => onExport(Number(quality) / 100) }}
    >
      <ViewOptions label={tr.quality} value={quality} onChange={setQuality}>
        {QUALITIES.map((value) => (
          <div key={value}>{value}%</div>
        ))}
      </ViewOptions>
    </ViewDialog>
  );
}
