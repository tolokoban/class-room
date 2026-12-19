import { Theme, ViewTooltip } from "@tolokoban/ui";
import React from "react";

import { useTranslation } from "../../translation";
import { formatPercent, MAX_PERCENT, MIN_PERCENT, useFontSizeField } from "./hooks";

import Styles from "./FontSizeField.module.css";

const $ = Theme.classNames;

export interface FontSizeFieldProps {
  className?: string;
  /** In `em` (relative to the text of the slide), or `undefined` for the default value. */
  value: number | undefined;
  /** The default value (in `em`), displayed when the field is empty. */
  placeholder: number;
  /** Called with `undefined` when the field is emptied. */
  onChange(this: void, value: number | undefined): void;
}

/**
 * The size of a title, typed as a percentage of the text of the slide.
 * Emptying the field restores the default value.
 */
export function FontSizeField({ className, value, placeholder, onChange }: FontSizeFieldProps) {
  const tr = useTranslation();
  const id = React.useId();
  const field = useFontSizeField(value, onChange);

  return (
    <div className={$.join(className, Styles.fontSizeField)}>
      <label htmlFor={id}>{tr.fontSize}</label>
      <div>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={MIN_PERCENT}
          max={MAX_PERCENT}
          step={1}
          placeholder={formatPercent(placeholder)}
          value={field.text}
          onChange={field.handleChange}
          onBlur={field.handleBlur}
        />
        <ViewTooltip content={tr.fontSizeHelp}>
          <span>%</span>
        </ViewTooltip>
      </div>
    </div>
  );
}
