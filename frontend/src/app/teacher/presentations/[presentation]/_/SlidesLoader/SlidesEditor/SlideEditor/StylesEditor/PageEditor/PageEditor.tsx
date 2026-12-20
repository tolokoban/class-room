import { IconReset, Theme, ViewButton } from "@tolokoban/ui";

import { CssEditor } from "@/components/CssEditor";
import { HeadingsStyle, MAX_PAGE_CSS_LENGTH } from "@/components/ViewSlide";

import { usePageEditor } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./PageEditor.module.css";

const $ = Theme.classNames;

export interface PageEditorProps {
  className?: string;
  /** Styles of the default style of the presentation, or of a layer. */
  value: HeadingsStyle;
  /** Name of the edited style, displayed above the title. */
  caption: string;
  onChange(this: void, update: (style: HeadingsStyle) => HeadingsStyle): void;
}

/** CSS applied to the container of the slides of a style (the default one or a layer). */
export function PageEditor({ className, value, caption, onChange }: PageEditorProps) {
  const tr = useTranslation();
  const page = usePageEditor(value, onChange);

  return (
    <section className={$.join(className, Styles.pageEditor)}>
      <header>
        <hgroup>
          <p>{caption}</p>
          <h2>{tr.title}</h2>
        </hgroup>
        <ViewButton variant="text" icon={IconReset} enabled={page.canReset} onClick={page.reset}>
          {tr.reset}
        </ViewButton>
      </header>
      <CssEditor value={page.css} onChange={page.set} maxLength={MAX_PAGE_CSS_LENGTH} />
    </section>
  );
}
