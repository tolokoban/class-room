import { Theme } from "@tolokoban/ui";
import React from "react";

import { PLANE_AUTO, PLANE_UNITS } from "@/components/ViewSlide";

import { usePlaneLengthField } from "./hooks";

import Styles from "./PlaneLengthField.module.css";

const $ = Theme.classNames;

export interface PlaneLengthFieldProps {
  className?: string;
  label: string;
  /** A length like `12cqw`, `auto`, or `undefined` for the default value. */
  value: string | undefined;
  /** The default value, displayed when the field is empty. */
  placeholder: string;
  /** `auto` can be chosen in the list of units (the size of a markdown plane). */
  allowAuto?: boolean;
  /** Called with `undefined` when the field is emptied. */
  onChange(this: void, value: string | undefined): void;
}

/**
 * A length of a plane: a number and a unit that only depends on the size of the slide
 * (`%`, `cqw`, `cqh`, `cqmin` or `cqmax`), or `auto` if it is allowed.
 * Emptying the number restores the default value.
 */
export function PlaneLengthField({
  className,
  label,
  value,
  placeholder,
  allowAuto = false,
  onChange,
}: PlaneLengthFieldProps) {
  const id = React.useId();
  const field = usePlaneLengthField(value, onChange);

  return (
    <div className={$.join(className, Styles.planeLengthField)}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        step="any"
        placeholder={field.isAuto ? "" : placeholder}
        disabled={field.isAuto}
        value={field.number}
        onChange={field.handleNumberChange}
      />
      <select value={field.choice} onChange={field.handleChoiceChange}>
        {PLANE_UNITS.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
        {(allowAuto || field.isAuto) && <option value={PLANE_AUTO}>{PLANE_AUTO}</option>}
      </select>
    </div>
  );
}
