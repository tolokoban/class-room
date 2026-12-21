import { Icon, Theme, ViewInputText } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useNameForm } from "./hooks";

import Styles from "./NameForm.module.css";

const $ = Theme.classNames;

export interface NameFormProps {
  className?: string;
  label: string;
  /** Caption of the button. */
  action: string;
  icon?: Icon;
  /** Initial value (the current name for a rename). */
  initial?: string;
  /** Empty the input after a successful submit (for a creation). */
  resetOnSuccess?: boolean;
  /** @returns `true` on success. */
  onSubmit(name: string): Promise<boolean>;
}

/**
 * An input for a name (of a file, a folder, a presentation…), with a button to submit it.
 * The button is disabled while the name is empty or unchanged.
 */
export function NameForm({
  className,
  label,
  action,
  icon,
  initial,
  resetOnSuccess,
  onSubmit,
}: NameFormProps) {
  const form = useNameForm(initial ?? "", resetOnSuccess ?? false, onSubmit);

  return (
    <div className={$.join(className, Styles.nameForm)}>
      <ViewInputText
        label={label}
        value={form.value}
        onChange={form.setValue}
        onEnterKeyPressed={form.submit}
      />
      <UiButton icon={icon} enabled={form.canSubmit} waiting={form.pending} onClick={form.submit}>
        {action}
      </UiButton>
    </div>
  );
}
