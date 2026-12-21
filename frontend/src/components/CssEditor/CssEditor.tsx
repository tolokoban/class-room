import { Theme } from "@tolokoban/ui";

import { PastedImage, useCssEditor } from "./hooks";
import { CssImagePicker } from "./image-picker";

import Styles from "./CssEditor.module.css";

const $ = Theme.classNames;

export interface CssEditorProps {
  className?: string;
  value: string;
  onChange(this: void, value: string): void;
  /** Maximum number of characters: the changes that would exceed it are refused. */
  maxLength?: number;
  /**
   * Called when an image is pasted in the value of `background` or `background-image`
   * (otherwise, the images that are pasted are ignored). Without it, they are always ignored.
   * See `PastedImage`.
   */
  onPasteImage?(this: void, image: File): PastedImage;
  /**
   * When the cursor starts an item of the value of `background` or `background-image`,
   * `hint` is displayed after it, and `Tab` calls `pick()` to insert an image.
   * Without it (e.g. when there is no image to choose), `Tab` always indents.
   */
  imagePicker?: CssImagePicker;
}

/**
 * Editor of CSS declarations (and rules nested with `&`), as in the attribute `style`:
 * syntax highlighting, and autocompletion of the properties and of their values (`Ctrl+Space`).
 * `Tab` indents (`Escape` then `Tab` moves the focus).
 * An image can be pasted in the value of `background` or `background-image` (see `onPasteImage`),
 * or chosen with `Tab` (see `imagePicker`).
 * The variables of the closest `CssVariablesContext` are suggested as soon as `--` is typed.
 */
export function CssEditor({
  className,
  value,
  onChange,
  maxLength,
  onPasteImage,
  imagePicker,
}: CssEditorProps) {
  const ref = useCssEditor(value, onChange, maxLength, onPasteImage, imagePicker);

  return <div ref={ref} className={$.join(className, Styles.cssEditor)} />;
}
