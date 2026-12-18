import { IconAdd, Theme, ViewFloatingButton, ViewSpinner, ViewTooltip } from "@tolokoban/ui";

import { getPresentationImageUrl } from "@/service/calls/presentation";

import { useImageColumn } from "./hooks";
import { ImageThumb } from "./ImageThumb";
import { ImageViewer } from "./ImageViewer";
import { useTranslation } from "./translation";

import Styles from "./ImageColumn.module.css";

const $ = Theme.classNames;

export interface ImageColumnProps {
  className?: string;
  presentationId: number;
  /** IDs of the images used by the slides: they can't be deleted. */
  usedImages: ReadonlySet<number>;
  /** Choose new images to upload. */
  onAdd(this: void): void;
  /** Insert an image at the cursor of the editor. */
  onInsert(this: void, imageId: number): void;
  /** Save the slides now. It never rejects. */
  onSaveNow(this: void): Promise<void>;
}

/**
 * The previews of the images stored for a presentation, with a floating button "Add"
 * in the bottom right corner.
 * A double-click inserts an image in the slide, a right-click opens a menu
 * (insert, update, preview in fullscreen, delete). The unused images can be deleted.
 */
export function ImageColumn({
  className,
  presentationId,
  usedImages,
  onAdd,
  onInsert,
  onSaveNow,
}: ImageColumnProps) {
  const tr = useTranslation();
  const column = useImageColumn({ presentationId, usedImages, onInsert, onSaveNow });

  return (
    <div className={$.join(className, Styles.imageColumn)}>
      <div>
        {column.isLoading && <ViewSpinner />}
        {column.error && <p>{column.error.message}</p>}
        {column.isEmpty && <p>{tr.empty}</p>}
        <ul>
          {column.images.map(({ id }) => (
            <ImageThumb
              key={id}
              imageId={id}
              src={getPresentationImageUrl(id, undefined, true)}
              used={usedImages.has(id)}
              busy={column.busy.has(id)}
              onInsert={() => onInsert(id)}
              onMenu={(event) => column.openMenu(event, id)}
              onDelete={() => void column.remove(id)}
            />
          ))}
        </ul>
      </div>
      <div className={Styles.add}>
        <ViewTooltip content={tr.add}>
          <ViewFloatingButton icon={IconAdd} onClick={onAdd} />
        </ViewTooltip>
      </div>
      <input
        ref={column.refFile}
        type="file"
        accept="image/*"
        hidden
        onChange={column.handleUpdateFile}
      />
      {column.menu.element}
      {column.viewed !== null && (
        <ImageViewer imageId={column.viewed} onClose={column.closeViewer} />
      )}
    </div>
  );
}
