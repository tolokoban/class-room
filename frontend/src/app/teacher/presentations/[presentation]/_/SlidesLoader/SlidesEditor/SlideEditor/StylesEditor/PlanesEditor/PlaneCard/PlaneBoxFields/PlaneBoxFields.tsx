import { Theme } from "@tolokoban/ui";

import { isPlaneAutoSizeAllowed, PlaneBoxKey, SlidePlane } from "@/components/ViewSlide";

import { setPlaneAttribute } from "../../planes";
import { PlaneLengthField } from "./PlaneLengthField";
import { useTranslation } from "./translation";

import Styles from "./PlaneBoxFields.module.css";

const $ = Theme.classNames;

export interface PlaneBoxFieldsProps {
  className?: string;
  value: SlidePlane;
  onChange(this: void, update: (plane: SlidePlane) => SlidePlane): void;
}

/**
 * The position (`left`, `top`, `right`, `bottom`: `0` by default) and the size (`width`,
 * `height`: `100%` by default, or `auto` for markdown) of a plane, like the CSS properties
 * (see `getPlaneCss()`).
 */
export function PlaneBoxFields({ className, value, onChange }: PlaneBoxFieldsProps) {
  const tr = useTranslation();
  const field = (key: PlaneBoxKey) => (
    <PlaneLengthField
      label={tr[key]}
      value={value[key]}
      placeholder={key === "width" || key === "height" ? "100%" : "0"}
      allowAuto={isPlaneAutoSizeAllowed(value.fill, key)}
      onChange={(length) => onChange((plane) => setPlaneAttribute(plane, key, length))}
    />
  );

  return (
    <div className={$.join(className, Styles.planeBoxFields)}>
      <fieldset>
        <legend>{tr.position}</legend>
        {field("left")}
        {field("top")}
        {field("right")}
        {field("bottom")}
      </fieldset>
      <fieldset>
        <legend>{tr.size}</legend>
        {field("width")}
        {field("height")}
      </fieldset>
    </div>
  );
}
