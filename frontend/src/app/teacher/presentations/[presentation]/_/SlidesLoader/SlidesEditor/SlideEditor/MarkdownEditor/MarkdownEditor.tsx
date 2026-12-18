import { Theme } from "@tolokoban/ui";

import { CodeEditor } from "@/components/CodeEditor";
import { SplitView, SplitViewSizing } from "@/components/SplitView";

import { useImageInput } from "./hooks";
import { ImageColumn } from "./ImageColumn";
import { useTranslation } from "./translation";

import Styles from "./MarkdownEditor.module.css";

const $ = Theme.classNames;

/** The column of the images is on the right, between 80 and 260 pixels wide. */
const IMAGES_SIZING: SplitViewSizing = { side: "second", unit: "px", min: 80, max: 260 };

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
  /** IDs of the images used by the slides (even the ones that are not saved yet). */
  usedImages: ReadonlySet<number>;
  /** Save the slides now. It never rejects. */
  onSaveNow(this: void): Promise<void>;
}

/**
 * Editor of the markdown of a slide, with the images of the presentation in a column
 * on the right. The images can be pasted, dropped, or chosen with the button "Add":
 * they are sent to the backend, and inserted at the cursor.
 */
export function MarkdownEditor({
  className,
  presentationId,
  slideKey,
  value,
  onChange,
  placeholders,
  usedImages,
  onSaveNow,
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
      </header>
      <SplitView
        initial={160}
        sizing={IMAGES_SIZING}
        storageKey="presentation-editor/images"
        label={tr.resize}
      >
        <CodeEditor
          key={slideKey}
          ref={input.refText}
          value={value}
          onChange={(markdown) => onChange(slideKey, () => markdown)}
          onPaste={input.handlePaste}
        />
        <ImageColumn
          presentationId={presentationId}
          usedImages={usedImages}
          onAdd={input.openFiles}
          onInsert={input.insertImage}
          onSaveNow={onSaveNow}
        />
      </SplitView>
      <input
        ref={input.refFiles}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={input.handleFiles}
      />
    </div>
  );
}
