import { Theme, ViewDialog, ViewInputText } from "@tolokoban/ui";
import React from "react";

import { useTranslation } from "./translation";

import Styles from "./NameDialog.module.css";

const $ = Theme.classNames;

export interface NameDialogProps {
  className?: string;
  title: string;
  /** Caption of the button that validates the name. */
  action: string;
  /** Name of the folder that will contain the new item, or `null`. */
  parentName?: string | null;
  initial?: string;
  onCancel(this: void): void;
  /** @param name It is never empty. */
  onSubmit(this: void, name: string): void;
}

/** Ask the name of a folder or of a presentation. */
export function NameDialog({
  className,
  title,
  action,
  parentName = null,
  initial = "",
  onCancel,
  onSubmit,
}: NameDialogProps) {
  const tr = useTranslation();
  const [value, setValue] = React.useState(initial);
  const name = value.trim();
  const submit = () => {
    if (name) onSubmit(name);
  };

  return (
    <ViewDialog
      className={$.join(className)}
      title={title}
      buttonCancel={{ children: tr.cancel, onClick: onCancel }}
      buttonValidate={{ children: action, enabled: name !== "", onClick: submit }}
    >
      <div className={Styles.nameDialog}>
        {parentName !== null && <p>{tr.parent$(parentName)}</p>}
        <ViewInputText
          label={tr.name}
          value={value}
          onChange={setValue}
          autofocus
          onEnterKeyPressed={submit}
        />
      </div>
    </ViewDialog>
  );
}
