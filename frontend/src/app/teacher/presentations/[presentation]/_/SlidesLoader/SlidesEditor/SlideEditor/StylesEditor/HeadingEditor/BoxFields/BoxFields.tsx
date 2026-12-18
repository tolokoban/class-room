import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../translation";
import { HeadingFieldsProps } from "../types";
import { ColorField } from "./ColorField";
import { LengthField } from "./LengthField";

import Styles from "./BoxFields.module.css";

const $ = Theme.classNames;

/** Colors of the text and of the background of a title, its padding and its margins. */
export function BoxFields({ className, value, defaults, onChange }: HeadingFieldsProps) {
  const tr = useTranslation();
  const length = (key: "paddingBlock" | "paddingInline" | "marginTop" | "marginBottom") => ({
    value: value[key],
    placeholder: defaults[key],
    onChange: (length: number | undefined) => onChange(key, length),
  });

  return (
    <div className={$.join(className, Styles.boxFields)}>
      <ColorField
        label={tr.color}
        value={value.color}
        onChange={(color) => onChange("color", color)}
      />
      <ColorField
        label={tr.background}
        value={value.background}
        onChange={(color) => onChange("background", color)}
      />
      <fieldset>
        <legend>{tr.padding}</legend>
        <LengthField label={tr.vertical} {...length("paddingBlock")} />
        <LengthField label={tr.horizontal} {...length("paddingInline")} />
      </fieldset>
      <fieldset>
        <legend>{tr.margin}</legend>
        <LengthField label={tr.top} {...length("marginTop")} />
        <LengthField label={tr.bottom} {...length("marginBottom")} />
      </fieldset>
    </div>
  );
}
