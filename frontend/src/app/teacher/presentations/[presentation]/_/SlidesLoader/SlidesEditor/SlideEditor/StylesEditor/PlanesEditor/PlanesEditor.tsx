import { Theme } from "@tolokoban/ui";

import { HeadingsStyle } from "@/components/ViewSlide";

import { ImagePicker } from "../ImagePicker";
import { PlaneListKey } from "../layers";
import { AddButtons } from "./AddButtons";
import { usePlanesEditor } from "./hooks";
import { PlaneCard } from "./PlaneCard";
import { useTranslation } from "./translation";

import Styles from "./PlanesEditor.module.css";

const $ = Theme.classNames;

export interface PlanesEditorProps {
  className?: string;
  /** The images are added to the library of this presentation. */
  presentationId: number;
  /** Styles of the default style of the presentation, or of a layer. */
  value: HeadingsStyle;
  /** The edited list: the backgrounds or the overlays. */
  listKey: PlaneListKey;
  /** Name of the edited style, displayed above the title. */
  caption: string;
  onChange(this: void, update: (style: HeadingsStyle) => HeadingsStyle): void;
}

/**
 * The backgrounds (under the content of the slides) or the overlays (above it) of a style:
 * planes filled with a color or an image. The list starts with the plane in front of the others.
 * An image can be imported, chosen in the library of the presentation, or pasted (Ctrl+V).
 */
export function PlanesEditor({
  className,
  presentationId,
  value,
  listKey,
  caption,
  onChange,
}: PlanesEditorProps) {
  const tr = useTranslation();
  const editor = usePlanesEditor(presentationId, value, listKey, onChange);
  const { planes, picker, expandedPlaneIndex, setExpandedPlaneIndex } = editor;

  return (
    <section className={$.join(className, Styles.planesEditor)}>
      <header>
        <p>{caption}</p>
        <h2>{tr[listKey]}</h2>
      </header>
      <AddButtons
        enabled={!editor.isFull}
        onAddColor={editor.addColor}
        onAddMarkdown={editor.addMarkdown}
        onPickImage={picker.images.length > 0 ? () => picker.open("add") : undefined}
        onImport={editor.upload.send}
      />
      {editor.upload.pending > 0 && <p>{tr.uploading$(String(editor.upload.pending))}</p>}
      {planes.length === 0 && <em>{tr.empty}</em>}
      <ol>
        {planes
          .map((plane, index) => (
            <li key={index}>
              <PlaneCard
                value={plane}
                canMoveUp={index < planes.length - 1}
                canMoveDown={index > 0}
                expanded={index === expandedPlaneIndex}
                onExpand={() => {
                  setExpandedPlaneIndex(index);
                }}
                onCollapse={() => {
                  if (index === expandedPlaneIndex) setExpandedPlaneIndex(-1);
                }}
                onChange={(change) => editor.change(index, change)}
                onMove={(delta) => editor.move(index, delta)}
                onRemove={() => editor.remove(index)}
                onPickImage={picker.images.length > 0 ? () => picker.open(index) : undefined}
              />
            </li>
          ))
          .reverse()}
      </ol>
      {picker.isOpen && (
        <ImagePicker images={picker.images} onSelect={picker.select} onCancel={picker.cancel} />
      )}
      <p>{tr[`${listKey}Help`]}</p>
    </section>
  );
}
