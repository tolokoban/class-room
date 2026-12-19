import { IconReset, Theme, ViewButton } from "@tolokoban/ui";

import { HeadingLevel, HeadingsStyle } from "@/components/ViewSlide";

import { BoxFields } from "./BoxFields";
import { FontFields } from "./FontFields";
import { useHeadingEditor } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./HeadingEditor.module.css";

const $ = Theme.classNames;

export interface HeadingEditorProps {
  className?: string;
  level: HeadingLevel;
  /** Styles of the titles: the default ones of the presentation, or the ones of a layer. */
  value: HeadingsStyle;
  /**
   * The default styles of the presentation when `value` is a layer: they give the default
   * values of the attributes, and the numbering can't be changed (it is the same everywhere).
   */
  base?: HeadingsStyle;
  /** Name of the edited style, displayed above the title. */
  caption: string;
  onChange(this: void, update: (style: HeadingsStyle) => HeadingsStyle): void;
}

/**
 * Details of the style of a title: font, size, bold…, colors, padding, margins and numbering.
 * Each attribute can be restored to its default value.
 */
export function HeadingEditor({
  className,
  level,
  value,
  base,
  caption,
  onChange,
}: HeadingEditorProps) {
  const tr = useTranslation();
  const heading = useHeadingEditor(level, value, onChange, base);

  return (
    <section className={$.join(className, Styles.headingEditor)}>
      <header>
        <hgroup>
          <p>{caption}</p>
          <h2>{tr.title$(String(level), `h${level}`)}</h2>
        </hgroup>
        <ViewButton
          variant="text"
          icon={IconReset}
          enabled={heading.canReset}
          onClick={heading.reset}
        >
          {tr.reset}
        </ViewButton>
      </header>
      <p className={Styles.blank}>{base ? tr.blankLayer : tr.blankDefault}</p>
      <FontFields
        value={heading.value}
        defaults={heading.defaults}
        withNumbering={!base}
        onChange={heading.set}
      />
      <BoxFields value={heading.value} defaults={heading.defaults} onChange={heading.set} />
    </section>
  );
}
