import { Theme, ViewSwitch } from "@tolokoban/ui";

import { CssEditor } from "@/components/CssEditor";
import { HeadingsStyle, MAX_PAGE_CSS_LENGTH } from "@/components/ViewSlide";

import { ImagePicker } from "../ImagePicker";
import { usePageEditor } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./PageEditor.module.css";

const $ = Theme.classNames;

export interface PageEditorProps {
  className?: string;
  /** The images pasted in the CSS are added to the library of this presentation. */
  presentationId: number;
  /** Styles of the default style of the presentation, or of a layer. */
  value: HeadingsStyle;
  /** The default style, when a layer is edited: it gives the inherited vertical centering. */
  base?: HeadingsStyle;
  /** Name of the edited CSS class (without the dot), or `null` to edit the CSS of the page. */
  cssClass: string | null;
  onChange(this: void, update: (style: HeadingsStyle) => HeadingsStyle): void;
}

/**
 * CSS applied to the container of the slides of a style (the default one or a layer), or to the
 * elements of a CSS class of this style (like the pragma `@class .name {` of a slide).
 * An image pasted in the value of `background` or `background-image` is added to the
 * library of the presentation, and its URL `url(image:12)` is inserted. There, `Tab` opens
 * the choice of an image of the library (if it is not empty).
 * For the page, a switch enables the vertical centering of the content of the slides.
 */
export function PageEditor({
  className,
  presentationId,
  value,
  base,
  cssClass,
  onChange,
}: PageEditorProps) {
  const tr = useTranslation();
  const page = usePageEditor(presentationId, value, base, cssClass, onChange);

  return (
    <section className={$.join(className, Styles.pageEditor)}>
      {cssClass === null && (
        <ViewSwitch value={page.centered} onChange={page.setCentered}>
          {tr.autoCenter}
        </ViewSwitch>
      )}
      <CssEditor
        value={page.css}
        onChange={page.set}
        maxLength={MAX_PAGE_CSS_LENGTH}
        onPasteImage={page.pasteImage}
        imagePicker={page.picker.editorPicker}
      />
      {page.picker.isOpen && (
        <ImagePicker
          images={page.picker.images}
          onSelect={page.picker.select}
          onCancel={page.picker.cancel}
        />
      )}
    </section>
  );
}
