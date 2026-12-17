import React from "react";

/**
 * State of a `NameForm`. The value follows `initial` when it changes (after a rename
 * made elsewhere, or when another item is selected).
 */
export function useNameForm(
  initial: string,
  resetOnSuccess: boolean,
  onSubmit: (name: string) => Promise<boolean>,
) {
  const [value, setValue] = React.useState(initial);
  const [pending, setPending] = React.useState(false);
  React.useEffect(() => setValue(initial), [initial]);
  const name = value.trim();
  const canSubmit = name !== "" && name !== initial && !pending;
  const submit = () => {
    if (!canSubmit) return;

    setPending(true);
    onSubmit(name)
      .then((success) => {
        if (success && resetOnSuccess) setValue("");
      })
      .finally(() => setPending(false));
  };

  return { value, setValue, canSubmit, pending, submit };
}
