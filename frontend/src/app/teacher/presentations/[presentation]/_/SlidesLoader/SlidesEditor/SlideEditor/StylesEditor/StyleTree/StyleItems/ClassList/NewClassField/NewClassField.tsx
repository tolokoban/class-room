import { IconAdd, Theme, ViewInputText, ViewTooltip } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";
import { HeadingsStyle } from "@/components/ViewSlide";

import { useNewClassField } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./NewClassField.module.css";

const $ = Theme.classNames;

export interface NewClassFieldProps {
  className?: string;
  /** The style the class is added to: its name must not be one of its classes. */
  value: HeadingsStyle;
  /** @param name The name of the new class, valid and without the dot. */
  onAdd(this: void, name: string): void;
}

/** Name of a new CSS class (without the dot), added with `Enter` or the button. */
export function NewClassField({ className, value, onAdd }: NewClassFieldProps) {
  const tr = useTranslation();
  const field = useNewClassField(value, onAdd);

  return (
    <div className={$.join(className, Styles.newClassField)}>
      <div>
        <ViewInputText
          placeholder={tr.placeholder}
          value={field.text}
          onChange={field.setText}
          onEnterKeyPressed={field.add}
        />
        <ViewTooltip content={tr.add}>
          <UiButton icon={IconAdd} enabled={field.canAdd} onClick={field.add} />
        </ViewTooltip>
      </div>
      {field.error && <small>{field.error}</small>}
    </div>
  );
}
