import React from "react";

import { formatPlaneLength, parsePlaneLength, PLANE_AUTO, PlaneUnit } from "@/components/ViewSlide";

/** What the list of units can choose: a unit, or `auto` (see `PlaneLengthFieldProps.allowAuto`). */
export type PlaneLengthChoice = PlaneUnit | typeof PLANE_AUTO;

/**
 * The number and the unit (or `auto`) of a length of a plane, and their handlers.
 * @param value A length like `12cqw`, `auto`, or `undefined` for the default value.
 * @param onChange Called with `undefined` when the number is emptied.
 */
export function usePlaneLengthField(
  value: string | undefined,
  onChange: (value: string | undefined) => void,
) {
  const parsed = parsePlaneLength(value);
  const isAuto = value === PLANE_AUTO;
  /** The unit chosen while the number is empty. */
  const [emptyUnit, setEmptyUnit] = React.useState<PlaneUnit>("%");
  const unit = parsed?.unit ?? emptyUnit;

  return {
    isAuto,
    number: parsed?.value ?? "",
    choice: (isAuto ? PLANE_AUTO : unit) as PlaneLengthChoice,
    handleNumberChange: (event: React.ChangeEvent<HTMLInputElement>) => {
      const number = event.target.valueAsNumber;
      if (event.target.value === "") onChange(undefined);
      else if (Number.isFinite(number)) onChange(formatPlaneLength(number, unit));
    },
    handleChoiceChange: (event: React.ChangeEvent<HTMLSelectElement>) => {
      const next = event.target.value as PlaneLengthChoice;
      if (next === PLANE_AUTO) {
        onChange(PLANE_AUTO);
        return;
      }

      setEmptyUnit(next);
      // Leaving `auto` restores the default value: there is no number to keep.
      onChange(parsed ? formatPlaneLength(parsed.value, next) : undefined);
    },
  };
}
