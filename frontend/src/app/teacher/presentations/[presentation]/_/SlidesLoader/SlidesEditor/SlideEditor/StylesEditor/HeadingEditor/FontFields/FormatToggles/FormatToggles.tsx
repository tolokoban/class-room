import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../translation";
import { HeadingFieldsProps } from "../../types";

import Styles from "./FormatToggles.module.css";

const $ = Theme.classNames;

/** The attributes of a title that are switched on and off. */
const FLAGS = ["bold", "italic", "underline", "strikethrough"] as const;

/**
 * A button per attribute (bold, italic, underline, strikethrough), pressed when it is on.
 * Each button is written in the style it sets. A click on a button that has its default
 * value sets the opposite one; a click on a button that has been set restores its default
 * value (the attribute is left blank, see `useHeadingEditor()`).
 */
export function FormatToggles({ className, value, defaults, onChange }: HeadingFieldsProps) {
  const tr = useTranslation();

  return (
    <fieldset className={$.join(className, Styles.formatToggles)}>
      <legend>{tr.format}</legend>
      <div>
        {FLAGS.map((flag) => {
          const pressed = value[flag] ?? defaults[flag];
          return (
            <button
              key={flag}
              type="button"
              className={Styles[flag]}
              aria-pressed={pressed}
              data-set={value[flag] !== undefined}
              onClick={() => onChange(flag, value[flag] === undefined ? !pressed : undefined)}
            >
              {tr[flag]}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
