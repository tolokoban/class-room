import { Theme, ViewDialog } from "@tolokoban/ui";

import { ModalDialog } from "@/components/ModalDialog";
import { getPresentationImageUrl } from "@/service/calls/presentation";

import { useTranslation } from "./translation";

import Styles from "./ImagePicker.module.css";

const $ = Theme.classNames;

export interface ImagePickerProps {
  className?: string;
  /** IDs of the images of the library of the presentation. */
  images: number[];
  onSelect(this: void, imageId: number): void;
  onCancel(this: void): void;
}

/**
 * Choice of an image of the library of the presentation, among their previews
 * (a click or `Enter` chooses one). `Escape` cancels.
 */
export function ImagePicker({ className, images, onSelect, onCancel }: ImagePickerProps) {
  const tr = useTranslation();

  return (
    <ModalDialog open onCancel={onCancel}>
      <ViewDialog title={tr.title} buttonCancel={{ children: tr.cancel, onClick: onCancel }}>
        <ul className={$.join(className, Styles.imagePicker)}>
          {images.map((id, index) => (
            <li key={id}>
              <button
                type="button"
                aria-label={tr.image$(String(id))}
                autoFocus={index === 0}
                onClick={() => onSelect(id)}
              >
                <img src={getPresentationImageUrl(id, undefined, true)} alt="" draggable={false} />
              </button>
            </li>
          ))}
        </ul>
      </ViewDialog>
    </ModalDialog>
  );
}
