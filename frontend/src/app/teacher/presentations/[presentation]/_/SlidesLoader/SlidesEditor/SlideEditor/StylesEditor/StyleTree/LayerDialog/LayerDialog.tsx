import { Theme, ViewChip, ViewDialog } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { TagInput } from "../../../../TagInput";
import { useLayerDialog } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./LayerDialog.module.css";

const $ = Theme.classNames;

export interface LayerDialogProps {
  className?: string;
  /** The tags of the slides, proposed by the auto-completion. */
  suggestions: string[];
  /** Keys of the existing layers (see `getStyleLayerKey()`): a new layer can't have the same rules. */
  existing: string[];
  onCancel(this: void): void;
  /** @param rules The rules of the new layer: `+TAG` or `-TAG`. */
  onValidate(this: void, rules: string[]): void;
}

/**
 * Choice of the rules of a new layer of styles: the tags the slides must have (`+`)
 * and the ones they must not have (`-`). A click on a rule inverts its sign.
 */
export function LayerDialog({
  className,
  suggestions,
  existing,
  onCancel,
  onValidate,
}: LayerDialogProps) {
  const tr = useTranslation();
  const dialog = useLayerDialog(existing, onValidate);

  return (
    <ViewDialog
      className={$.join(className)}
      title={tr.title}
      buttonCancel={{ children: tr.cancel, onClick: onCancel }}
      buttonValidate={{ children: tr.validate, onClick: dialog.validate }}
    >
      <div className={Styles.layerDialog}>
        <p>{tr.help}</p>
        <div className={Styles.chips}>
          {dialog.rules.length === 0 && <em>{tr.empty}</em>}
          {dialog.rules.map((rule) => (
            <ViewChip
              key={rule}
              label={rule}
              color={rule.startsWith("+") ? "secondary-5" : "error"}
              removable
              onClick={() => dialog.invert(rule)}
              onRemove={() => dialog.remove(rule)}
            />
          ))}
        </div>
        <div className={Styles.sign}>
          {(["+", "-"] as const).map((sign) => (
            <UiButton
              key={sign}
              variant={dialog.sign === sign ? "filled" : "outlined"}
              onClick={() => dialog.setSign(sign)}
            >
              {sign === "+" ? tr.include : tr.exclude}
            </UiButton>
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
        <small className={$.join(dialog.error && Styles.error)}>
          {dialog.error ? tr[dialog.error] : tr.hint}
        </small>
      </div>
    </ViewDialog>
  );
}
