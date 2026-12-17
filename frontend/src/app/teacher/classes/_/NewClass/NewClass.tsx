import { IconAdd, Theme, ViewFloatingButton, ViewInputNumber, ViewInputText } from "@tolokoban/ui";

import { useTranslation } from "../../translation";
import { RX_CLASS_NAME, useNewClass } from "./hooks";

import Styles from "./NewClass.module.css";

const $ = Theme.classNames;

export interface NewClassProps {
  className?: string;
}

/** Form to create a new class. */
export function NewClass({ className }: NewClassProps) {
  const tr = useTranslation();
  const form = useNewClass();

  return (
    <div className={$.join(className, Styles.newClass)}>
      <ViewInputText
        ref={form.refName}
        label={tr.newClass}
        validator={RX_CLASS_NAME}
        value={form.name}
        onChange={form.setName}
        onEnterKeyPressed={() => {
          if (form.valid) form.add();
        }}
      />
      <ViewInputNumber
        label={tr.maxStudents}
        min={1}
        max={1000}
        value={form.maxStudents}
        onChange={form.setMaxStudents}
        onEnterKeyPressed={form.add}
      />
      <ViewFloatingButton
        icon={IconAdd}
        enabled={form.valid && !form.isPending}
        onClick={form.add}
      />
    </div>
  );
}
