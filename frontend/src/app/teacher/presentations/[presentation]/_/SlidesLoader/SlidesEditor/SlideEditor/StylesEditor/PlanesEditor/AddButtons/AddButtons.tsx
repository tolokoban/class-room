import { IconAdd, IconImage, IconImport, IconLanguageMarkdown, Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";
import { UiInputFile } from "@/components/UiInputFile";

import { useTranslation } from "./translation";

import Styles from "./AddButtons.module.css";

const $ = Theme.classNames;

export interface AddButtonsProps {
  className?: string;
  /** `false` when the list of planes is full. */
  enabled: boolean;
  onAddColor(this: void): void;
  onAddMarkdown(this: void): void;
  /** Opens the choice of an image of the library, or `undefined` if it is empty. */
  onPickImage?(this: void): void;
  onImport(this: void, files: File[]): void;
}

/**
 * The buttons that add a plane: a color, an image of the library, an imported image, or markdown.
 */
export function AddButtons({
  className,
  enabled,
  onAddColor,
  onAddMarkdown,
  onPickImage,
  onImport,
}: AddButtonsProps) {
  const tr = useTranslation();

  return (
    <div className={$.join(className, Styles.addButtons)}>
      <UiButton icon={IconAdd} enabled={enabled} onClick={onAddColor}>
        {tr.addColor}
      </UiButton>
      <UiButton icon={IconImage} enabled={enabled && !!onPickImage} onClick={onPickImage}>
        {tr.addLibraryImage}
      </UiButton>
      <UiInputFile icon={IconImport} accept="image/*" multiple enabled={enabled} onLoad={onImport}>
        {tr.importImage}
      </UiInputFile>
      <UiButton icon={IconLanguageMarkdown} enabled={enabled} onClick={onAddMarkdown}>
        {tr.addMarkdown}
      </UiButton>
    </div>
  );
}
