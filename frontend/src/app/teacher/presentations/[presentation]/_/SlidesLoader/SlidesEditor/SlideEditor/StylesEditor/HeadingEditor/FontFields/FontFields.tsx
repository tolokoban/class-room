import { Theme, ViewCombo } from "@tolokoban/ui";

import { FONT_FAMILIES, FontFamily, Numbering, NUMBERINGS } from "@/components/ViewSlide";

import { useTranslation } from "../translation";
import { HeadingFieldsProps } from "../types";
import { FontSizeField } from "./FontSizeField";
import { FormatToggles } from "./FormatToggles";
import { FONT_NAMES, formatNumberingExample } from "./options";

import Styles from "./FontFields.module.css";

const $ = Theme.classNames;

/** Key of the item "default value" of the lists. */
const DEFAULT = "";

export interface FontFieldsProps extends HeadingFieldsProps {
  /** `false` to hide the numbering (the layers of styles can't change it). */
  withNumbering: boolean;
}

/** Font, size, bold/italic/underline/strikethrough and numbering of a title. */
export function FontFields({
  className,
  value,
  defaults,
  withNumbering,
  onChange,
}: FontFieldsProps) {
  const tr = useTranslation();
  const numberingLabel = (numbering: Numbering) =>
    numbering === "none" ? tr.noNumbering : formatNumberingExample(numbering);

  return (
    <div className={$.join(className, Styles.fontFields)}>
      <ViewCombo
        label={tr.fontFamily}
        value={value.fontFamily ?? DEFAULT}
        onChange={(key) => onChange("fontFamily", key ? (key as FontFamily) : undefined)}
      >
        {[
          <div key={DEFAULT}>{tr.default}</div>,
          ...Object.entries(FONT_FAMILIES).map(([key, family]) => (
            <div key={key} style={{ fontFamily: family }}>
              {FONT_NAMES[key as FontFamily]}
            </div>
          )),
        ]}
      </ViewCombo>
      <FontSizeField
        value={value.fontSize}
        placeholder={defaults.fontSize}
        onChange={(size) => onChange("fontSize", size)}
      />
      <FormatToggles value={value} defaults={defaults} onChange={onChange} />
      {withNumbering && (
        <ViewCombo
          label={tr.numbering}
          value={value.numbering ?? DEFAULT}
          onChange={(key) => onChange("numbering", key ? (key as Numbering) : undefined)}
        >
          {[
            <div key={DEFAULT}>{tr.defaultValue$(numberingLabel(defaults.numbering))}</div>,
            ...NUMBERINGS.map((numbering) => (
              <div key={numbering}>{numberingLabel(numbering)}</div>
            )),
          ]}
        </ViewCombo>
      )}
    </div>
  );
}
