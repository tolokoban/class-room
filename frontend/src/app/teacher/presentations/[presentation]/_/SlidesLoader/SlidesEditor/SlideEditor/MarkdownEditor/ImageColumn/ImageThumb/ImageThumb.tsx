import { IconDelete, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import { useTranslation } from "./translation";

import Styles from "./ImageThumb.module.css";

const $ = Theme.classNames;

export interface ImageThumbProps {
  className?: string;
  imageId: number;
  /** URL of the preview of the image. */
  src: string;
  /** Used by a slide: it can't be deleted. */
  used: boolean;
  /** Being updated or deleted. */
  busy: boolean;
  onInsert(this: void): void;
  /** Open the context menu. */
  onMenu(this: void, event: React.MouseEvent): void;
  onDelete(this: void): void;
}

/**
 * Preview of an image of a presentation. A double-click (or `Enter`) inserts it,
 * a right-click opens its menu. A floating button deletes it if no slide uses it.
 */
export function ImageThumb({
  className,
  imageId,
  src,
  used,
  busy,
  onInsert,
  onMenu,
  onDelete,
}: ImageThumbProps) {
  const tr = useTranslation();

  return (
    <li className={$.join(className, Styles.imageThumb, busy && Styles.busy)}>
      <button
        type="button"
        aria-label={tr.image$(String(imageId))}
        onDoubleClick={onInsert}
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;

          event.preventDefault();
          onInsert();
        }}
        onContextMenu={onMenu}
      >
        <img src={src} alt="" draggable={false} />
      </button>
      {!used && (
        <div className={Styles.delete}>
          <ViewTooltip content={tr.delete$(String(imageId))}>
            <ViewFloatingButton size="S" color="error" icon={IconDelete} onClick={onDelete} />
          </ViewTooltip>
        </div>
      )}
    </li>
  );
}
