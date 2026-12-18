import { IconClose, Theme, ViewButton } from "@tolokoban/ui";

import { ModalDialog } from "@/components/ModalDialog";
import { getPresentationImageUrl } from "@/service/calls/presentation";

import { useImageViewer } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./ImageViewer.module.css";

const $ = Theme.classNames;

export interface ImageViewerProps {
  className?: string;
  imageId: number;
  onClose(this: void): void;
}

/**
 * An image of a presentation in fullscreen, with its dimensions and a button to close it.
 * The wheel zooms around the cursor, a drag pans, and a double-click fits the image again.
 */
export function ImageViewer({ className, imageId, onClose }: ImageViewerProps) {
  const tr = useTranslation();
  const viewer = useImageViewer();

  return (
    <ModalDialog className={$.join(className, Styles.imageViewer)} open onCancel={onClose}>
      <header>
        <strong>
          {viewer.size && tr.dimensions$(String(viewer.size.width), String(viewer.size.height))}
        </strong>
        <span>{tr.hint}</span>
        <ViewButton icon={IconClose} onClick={onClose}>
          {tr.close}
        </ViewButton>
      </header>
      <div
        ref={viewer.ref}
        className={$.join(viewer.dragging && Styles.dragging)}
        {...viewer.handlers}
      >
        <img
          src={getPresentationImageUrl(imageId)}
          alt=""
          draggable={false}
          style={viewer.style}
          onLoad={viewer.handleLoad}
        />
      </div>
    </ModalDialog>
  );
}
