import { Theme, ViewChip, ViewDialog } from "@tolokoban/ui";

import { SLIDE_MAX_TAGS } from "@/service/calls/presentation";

import { TagInput } from "../../TagInput";
import { useTagsDialog } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./TagsDialog.module.css";

const $ = Theme.classNames;

export interface TagsDialogProps {
  className?: string;
  title: string;
  /** The current tags (of all the slides, when there are several). */
  initial: string[];
  /** The tags proposed by the auto-completion. */
  suggestions: string[];
  /** Several slides are changed at once. */
  multiple: boolean;
  onCancel(this: void): void;
  /** @param tags The tags in the dialog when the user validates it. */
  onValidate(this: void, tags: string[]): void;
}

/**
 * Lists the tags as chips (their cross removes them), and adds others with an input
 * that suggests the existing tags. Nothing changes before the validation.
 */
export function TagsDialog({
  className,
  title,
  initial,
  suggestions,
  multiple,
  onCancel,
  onValidate,
}: TagsDialogProps) {
  const tr = useTranslation();
  const dialog = useTagsDialog(initial, onValidate);

  return (
    <ViewDialog
      className={$.join(className)}
      title={title}
      buttonCancel={{ children: tr.cancel, onClick: onCancel }}
      buttonValidate={{ children: tr.validate, onClick: dialog.validate }}
    >
      <div className={Styles.tagsDialog}>
        {multiple && <p>{tr.multiple}</p>}
        <div className={Styles.chips}>
          {dialog.tags.length === 0 && <em>{tr.empty}</em>}
          {dialog.tags.map((tag) => (
            <ViewChip key={tag} label={tag} removable onRemove={() => dialog.remove(tag)} />
          ))}
        </div>
        <TagInput
          value={dialog.text}
          suggestions={suggestions.filter((tag) => !dialog.tags.includes(tag))}
          enabled={!dialog.full}
          onChange={dialog.setText}
          onAdd={dialog.add}
          onSubmit={dialog.validate}
          onRemoveLast={dialog.removeLast}
        />
        <small>{dialog.full ? tr.full$(String(SLIDE_MAX_TAGS)) : tr.hint}</small>
      </div>
    </ViewDialog>
  );
}
