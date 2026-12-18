import { Theme, ViewCombo } from "@tolokoban/ui";

import { FONT_FAMILIES, FontFamily, Numbering, NUMBERINGS } from "@/components/ViewSlide";

import { useTranslation } from "../translation";
import { HeadingFieldsProps } from "../types";
import { FormatToggles } from "./FormatToggles";
import { FONT_NAMES, formatFontSize, formatNumberingExample, getFontSizes } from "./options";

import Styles from "./FontFields.module.css";

const $ = Theme.classNames;

/** Key of the item "default value" of the lists. */
const DEFAULT = "";

/** Font, size, bold/italic/underline/strikethrough and numbering of a title. */
export function FontFields({ className, value, defaults, onChange }: HeadingFieldsProps) {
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
      <ViewCombo
        label={tr.fontSize}
        value={value.fontSize === undefined ? DEFAULT : String(value.fontSize)}
        onChange={(key) => onChange("fontSize", key ? Number(key) : undefined)}
      >
        {[
          <div key={DEFAULT}>{tr.defaultValue$(formatFontSize(defaults.fontSize))}</div>,
          ...getFontSizes(value.fontSize).map((size) => (
            <div key={String(size)}>{formatFontSize(size)}</div>
          )),
        ]}
      </ViewCombo>
      <FormatToggles value={value} defaults={defaults} onChange={onChange} />
      <ViewCombo
        label={tr.numbering}
        value={value.numbering ?? DEFAULT}
        onChange={(key) => onChange("numbering", key ? (key as Numbering) : undefined)}
      >
        {[
          <div key={DEFAULT}>{tr.defaultValue$(numberingLabel(defaults.numbering))}</div>,
          ...NUMBERINGS.map((numbering) => <div key={numbering}>{numberingLabel(numbering)}</div>),
        ]}
      </ViewCombo>
    </div>
  );
}
