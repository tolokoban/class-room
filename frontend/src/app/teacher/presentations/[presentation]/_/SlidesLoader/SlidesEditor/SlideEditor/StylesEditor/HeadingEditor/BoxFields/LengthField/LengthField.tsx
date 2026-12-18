import { Theme, ViewTooltip } from "@tolokoban/ui";
import React from "react";

import { useTranslation } from "../../translation";

import Styles from "./LengthField.module.css";

const $ = Theme.classNames;

/** Limits of the lengths, in `em` (the same as `sanitizeSlideStyle()`). */
const MIN = 0;
const MAX = 10;

export interface LengthFieldProps {
  className?: string;
  label: string;
  /** In `em`, or `undefined` for the default value. */
  value: number | undefined;
  /** The default value, displayed when the field is empty. */
  placeholder: number;
  /** Called with `undefined` when the field is emptied. Invalid values are ignored. */
  onChange(this: void, value: number | undefined): void;
}

/** A length in `em`: emptying the field restores the default value. */
export function LengthField({ className, label, value, placeholder, onChange }: LengthFieldProps) {
  const tr = useTranslation();
  const id = React.useId();
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.value === "") return onChange(undefined);

    const length = event.target.valueAsNumber;
    if (Number.isFinite(length) && length >= MIN && length <= MAX) onChange(length);
  };

  return (
    <div className={$.join(className, Styles.lengthField)}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        min={MIN}
        max={MAX}
        step={0.05}
        placeholder={String(placeholder)}
        value={value ?? ""}
        onChange={handleChange}
      />
      <ViewTooltip content={tr.unitHelp}>
        <span>{tr.unit}</span>
      </ViewTooltip>
    </div>
  );
}
