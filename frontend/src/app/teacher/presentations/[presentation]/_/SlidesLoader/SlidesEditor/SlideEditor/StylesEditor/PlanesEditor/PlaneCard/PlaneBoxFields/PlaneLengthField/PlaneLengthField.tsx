import { Theme } from "@tolokoban/ui";
import React from "react";

import {
  formatPlaneLength,
  parsePlaneLength,
  PLANE_UNITS,
  PlaneUnit,
} from "@/components/ViewSlide";

import Styles from "./PlaneLengthField.module.css";

const $ = Theme.classNames;

export interface PlaneLengthFieldProps {
  className?: string;
  label: string;
  /** A length like `12cqw`, or `undefined` for the default value. */
  value: string | undefined;
  /** The default value, displayed when the field is empty. */
  placeholder: string;
  /** Called with `undefined` when the field is emptied. */
  onChange(this: void, value: string | undefined): void;
}

/**
 * A length of a plane: a number and a unit that only depends on the size of the slide
 * (`%`, `cqw`, `cqh`, `cqmin` or `cqmax`). Emptying the number restores the default value.
 */
export function PlaneLengthField({
  className,
  label,
  value,
  placeholder,
  onChange,
}: PlaneLengthFieldProps) {
  const id = React.useId();
  const parsed = parsePlaneLength(value);
  /** The unit chosen while the number is empty. */
  const [emptyUnit, setEmptyUnit] = React.useState<PlaneUnit>("%");
  const unit = parsed?.unit ?? emptyUnit;

  return (
    <div className={$.join(className, Styles.planeLengthField)}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        step="any"
        placeholder={placeholder}
        value={parsed?.value ?? ""}
        onChange={(event) => {
          const number = event.target.valueAsNumber;
          if (event.target.value === "") onChange(undefined);
          else if (Number.isFinite(number)) onChange(formatPlaneLength(number, unit));
        }}
      />
      <select
        value={unit}
        onChange={(event) => {
          const next = event.target.value as PlaneUnit;
          setEmptyUnit(next);
          if (parsed) onChange(formatPlaneLength(parsed.value, next));
        }}
      >
        {PLANE_UNITS.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}
