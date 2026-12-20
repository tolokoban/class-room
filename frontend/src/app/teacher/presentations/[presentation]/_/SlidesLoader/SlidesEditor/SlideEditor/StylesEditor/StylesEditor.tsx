import { Theme } from "@tolokoban/ui";

import { SlideStyle } from "@/components/ViewSlide";

import { HeadingEditor } from "./HeadingEditor";
import { useStylesEditor } from "./hooks";
import { PageEditor } from "./PageEditor";
import { StyleTree } from "./StyleTree";
import { useTranslation } from "./translation";

import Styles from "./StylesEditor.module.css";

const $ = Theme.classNames;

export interface StylesEditorProps {
  className?: string;
  /** Styles of the whole presentation. */
  value: SlideStyle;
  /** All the tags of the slides, sorted: they are suggested for the rules of the layers. */
  tags: string[];
  onChange(this: void, update: (style: SlideStyle) => SlideStyle): void;
}

/**
 * Edition of the styles of the whole presentation: the tree of the styles on the left
 * (the default style, then the layers applied to the slides according to their tags),
 * and the details of the selected title, or the CSS of the page, on the right.
 */
export function StylesEditor({ className, value, tags, onChange }: StylesEditorProps) {
  const tr = useTranslation();
  const editor = useStylesEditor(value, onChange, tr.default);

  return (
    <div className={$.join(className, Styles.stylesEditor)}>
      <StyleTree
        value={value}
        tags={tags}
        defaultCaption={tr.default}
        selection={editor.selection}
        onSelect={editor.select}
        onChange={onChange}
      />
      {editor.selection.item === "page" ? (
        <PageEditor
          key={editor.selection.layer ?? ""}
          value={editor.edited}
          caption={editor.caption}
          onChange={editor.changeEdited}
        />
      ) : (
        <HeadingEditor
          level={editor.selection.item}
          value={editor.edited}
          base={editor.base}
          caption={editor.caption}
          onChange={editor.changeEdited}
        />
      )}
    </div>
  );
}
