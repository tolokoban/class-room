import { Theme } from "@tolokoban/ui";

import { SplitView } from "@/components/SplitView";
import { PresentationSlides } from "@/service/calls/presentation";

import { EditorHeader } from "./EditorHeader";
import { useSlidesEditor } from "./hooks";
import { SlideEditor } from "./SlideEditor";
import { SlideList } from "./SlideList";
import { useTranslation } from "./translation";

import Styles from "./SlidesEditor.module.css";

const $ = Theme.classNames;

export interface SlidesEditorProps {
  className?: string;
  presentationId: number;
  /** The slides when the editor is opened. The next changes are ignored. */
  initial: PresentationSlides;
  /** Load the slides again, dropping the changes that are not saved. */
  onReload(this: void): void;
}

/**
 * Editor of the slides of a presentation: the previews on the left, and the content
 * of the active slide on the right. Everything is saved automatically.
 */
export function SlidesEditor({ className, presentationId, initial, onReload }: SlidesEditorProps) {
  const tr = useTranslation();
  const editor = useSlidesEditor(presentationId, initial);

  return (
    <div className={$.join(className, Styles.slidesEditor)}>
      <EditorHeader
        presentationId={presentationId}
        name={initial.name}
        helpPage={editor.helpPage}
        saveState={editor.saveState}
        onRetry={editor.saveNow}
        onReload={() => {
          editor.discard();
          onReload();
        }}
      />
      <SplitView initial={25} storageKey="presentation-editor/columns" label={tr.resize}>
        <SlideList
          name={initial.name}
          slides={editor.slides}
          slideStyle={editor.style}
          selection={editor.selection}
          onSelect={editor.select}
          onAdd={editor.add}
          onDuplicate={editor.duplicate}
          onDelete={editor.remove}
          onMove={editor.move}
          onEnable={editor.enable}
          onChangeTags={editor.changeTags}
        />
        <SlideEditor
          presentationId={presentationId}
          slide={editor.selected}
          onChange={editor.change}
          placeholders={editor.placeholders}
          usedImages={editor.usedImages}
          onSaveNow={editor.flush}
          slideStyle={editor.style}
          tags={editor.tags}
          onSlideStyleChange={editor.changeStyle}
          tab={editor.tab}
          onTabChange={editor.setTab}
        />
      </SplitView>
      {editor.restoreDialog}
    </div>
  );
}
