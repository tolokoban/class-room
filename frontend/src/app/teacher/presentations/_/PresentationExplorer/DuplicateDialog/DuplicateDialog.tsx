import { Theme, ViewDialog, ViewInputText, ViewSwitch } from "@tolokoban/ui";

import { useDuplicateForm } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./DuplicateDialog.module.css";

const $ = Theme.classNames;

export interface DuplicateDialogProps {
  className?: string;
  /** Name of the presentation to duplicate. */
  source: string;
  /** Names of the presentations of the folder: the copy can't have one of them. */
  usedNames: readonly string[];
  onCancel(this: void): void;
  /**
   * @param name Never empty, nor in `usedNames`.
   * @param slides `false` to copy only the images and the styles (with their tags).
   */
  onSubmit(this: void, name: string, slides: boolean): void;
}

/** Ask the name of the copy of a presentation, and whether its slides are copied too. */
export function DuplicateDialog({
  className,
  source,
  usedNames,
  onCancel,
  onSubmit,
}: DuplicateDialogProps) {
  const tr = useTranslation();
  const form = useDuplicateForm(source, usedNames, onSubmit);

  return (
    <ViewDialog
      className={$.join(className)}
      title={tr.title$(source)}
      buttonCancel={{ children: tr.cancel, onClick: onCancel }}
      buttonValidate={{ children: tr.duplicate, enabled: form.isValid, onClick: form.submit }}
    >
      <div className={Styles.duplicateDialog}>
        <ViewInputText
          label={tr.name}
          value={form.value}
          onChange={form.setValue}
          autofocus
          onEnterKeyPressed={form.submit}
        />
        {form.isUsed && <p className={Styles.error}>{tr.nameUsed}</p>}
        <ViewSwitch value={form.slides} onChange={form.setSlides}>
          {tr.slides}
        </ViewSwitch>
        <p>{form.slides ? tr.withSlides : tr.withoutSlides}</p>
      </div>
    </ViewDialog>
  );
}
