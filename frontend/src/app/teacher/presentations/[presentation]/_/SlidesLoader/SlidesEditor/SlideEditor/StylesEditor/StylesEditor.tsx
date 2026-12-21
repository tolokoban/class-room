import { Theme } from "@tolokoban/ui";

import { CssVariablesContext } from "@/components/CssEditor";
import { SlideStyle } from "@/components/ViewSlide";

import { HeadingEditor } from "./HeadingEditor";
import { useSlideCssVariables, useStylesEditor } from "./hooks";
import { isPlaneListKey } from "./layers";
import { PageEditor } from "./PageEditor";
import { PlanesEditor } from "./PlanesEditor";
import { StyleTree } from "./StyleTree";
import { useTranslation } from "./translation";

import Styles from "./StylesEditor.module.css";

const $ = Theme.classNames;

export interface StylesEditorProps {
  className?: string;
  /** The images pasted in the CSS of the page are added to the library of this presentation. */
  presentationId: number;
  /** Styles of the whole presentation. */
  value: SlideStyle;
  /** All the tags of the slides, sorted: they are suggested for the rules of the layers. */
  tags: string[];
  onChange(this: void, update: (style: SlideStyle) => SlideStyle): void;
}

/**
 * Edition of the styles of the whole presentation: the tree of the styles on the left
 * (the default style, then the layers applied to the slides according to their tags),
 * and the details of the selected title, the CSS of the page or of a class, or the backgrounds
 * or the overlays, on the right.
 * Its CSS editors suggest the variables of the slides (`--slide-index`…).
 */
export function StylesEditor({
  className,
  presentationId,
  value,
  tags,
  onChange,
}: StylesEditorProps) {
  const tr = useTranslation();
  const editor = useStylesEditor(value, onChange, tr.default);
  const variables = useSlideCssVariables(tags);

  return (
    <CssVariablesContext value={variables}>
      <div className={$.join(className, Styles.stylesEditor)}>
        <StyleTree
          value={value}
          tags={tags}
          defaultCaption={tr.default}
          selection={editor.selection}
          onSelect={editor.select}
          onChange={onChange}
        />
        {isPlaneListKey(editor.selection.item) ? (
          <PlanesEditor
            presentationId={presentationId}
            value={editor.edited}
            listKey={editor.selection.item}
            caption={editor.caption}
            onChange={editor.changeEdited}
          />
        ) : typeof editor.selection.item === "string" ? (
          <PageEditor
            key={`${editor.selection.layer ?? ""}|${editor.selection.item}`}
            presentationId={presentationId}
            value={editor.edited}
            base={editor.base}
            cssClass={editor.cssClass}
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
    </CssVariablesContext>
  );
}
