import { IconImage, Theme, ViewButton } from "@tolokoban/ui";

import { CodeEditor } from "@/components/CodeEditor";

import { useImageInput } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./MarkdownEditor.module.css";

const $ = Theme.classNames;

export interface MarkdownEditorProps {
  className?: string;
  presentationId: number;
  /** Key of the edited slide. */
  slideKey: number;
  value: string;
  /**
   * @param slideKey Not always the current slide: an image can be uploaded while
   * another slide is selected.
   */
  onChange(this: void, slideKey: number, update: (markdown: string) => string): void;
  /** To fill with the texts displayed during the upload of the images. */
  placeholders: Set<string>;
}

/**
 * Editor of the markdown of a slide. The images can be pasted, dropped,
 * or chosen with a button: they are sent to the backend, and inserted at the cursor.
 */
export function MarkdownEditor({
  className,
  presentationId,
  slideKey,
  value,
  onChange,
  placeholders,
}: MarkdownEditorProps) {
  const tr = useTranslation();
  const input = useImageInput({ presentationId, slideKey, onChange, placeholders });

  return (
    <div
      className={$.join(className, Styles.markdownEditor, input.isDropping && Styles.dropping)}
      {...input.dropHandlers}
    >
      <header>
        <span>{tr.hint}</span>
        <ViewButton variant="text" icon={IconImage} onClick={input.openFiles}>
          {tr.image}
        </ViewButton>
        <input
          ref={input.refFiles}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={input.handleFiles}
        />
      </header>
      <CodeEditor
        key={slideKey}
        ref={input.refText}
        value={value}
        onChange={(markdown) => onChange(slideKey, () => markdown)}
        onPaste={input.handlePaste}
      />
    </div>
  );
}
