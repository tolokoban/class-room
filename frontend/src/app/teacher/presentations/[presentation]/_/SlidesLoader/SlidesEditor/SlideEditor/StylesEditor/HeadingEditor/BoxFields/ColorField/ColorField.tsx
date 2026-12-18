import { IconClose, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";
import React from "react";

import { useTranslation } from "../../translation";

import Styles from "./ColorField.module.css";

const $ = Theme.classNames;

export interface ColorFieldProps {
  className?: string;
  label: string;
  /** `#rrggbb`, or `undefined` for the default color. */
  value: string | undefined;
  onChange(this: void, value: string | undefined): void;
}

/** Choice of a color, that can be restored to the default one. */
export function ColorField({ className, label, value, onChange }: ColorFieldProps) {
  const tr = useTranslation();
  const id = React.useId();

  return (
    <div className={$.join(className, Styles.colorField, value === undefined && Styles.unset)}>
      <label htmlFor={id}>{label}</label>
      <div>
        <input
          id={id}
          type="color"
          // The color picker needs a color: black is proposed when it is the default one.
          value={value ?? "#000000"}
          onChange={(event) => onChange(event.target.value)}
        />
        {value === undefined ? (
          <span>{tr.default}</span>
        ) : (
          <ViewTooltip content={tr.resetColor}>
            <ViewFloatingButton size="S" icon={IconClose} onClick={() => onChange(undefined)} />
          </ViewTooltip>
        )}
      </div>
    </div>
  );
}
