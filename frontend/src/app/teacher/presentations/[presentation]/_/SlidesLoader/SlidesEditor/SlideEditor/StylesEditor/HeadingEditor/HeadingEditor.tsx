import { IconReset, Theme, ViewButton } from "@tolokoban/ui";

import { HeadingLevel, SlideStyle } from "@/components/ViewSlide";

import { BoxFields } from "./BoxFields";
import { FontFields } from "./FontFields";
import { useHeadingEditor } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./HeadingEditor.module.css";

const $ = Theme.classNames;

export interface HeadingEditorProps {
  className?: string;
  level: HeadingLevel;
  /** Styles of the whole presentation. */
  value: SlideStyle;
  onChange(this: void, update: (style: SlideStyle) => SlideStyle): void;
}

/**
 * Details of the style of a title: font, size, bold…, colors, padding, margins and numbering.
 * Each attribute can be restored to its default value.
 */
export function HeadingEditor({ className, level, value, onChange }: HeadingEditorProps) {
  const tr = useTranslation();
  const heading = useHeadingEditor(level, value, onChange);

  return (
    <section className={$.join(className, Styles.headingEditor)}>
      <header>
        <h2>{tr.title$(String(level), `h${level}`)}</h2>
        <ViewButton
          variant="text"
          icon={IconReset}
          enabled={heading.canReset}
          onClick={heading.reset}
        >
          {tr.reset}
        </ViewButton>
      </header>
      <FontFields value={heading.value} defaults={heading.defaults} onChange={heading.set} />
      <BoxFields value={heading.value} defaults={heading.defaults} onChange={heading.set} />
    </section>
  );
}
