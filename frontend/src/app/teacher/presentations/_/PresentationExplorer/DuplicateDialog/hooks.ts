import React from "react";

import { useTranslation } from "./translation";

/** @returns `base`, or `base (2)`, `base (3)`… : the first one that is not in `usedNames`. */
function makeUniqueName(base: string, usedNames: readonly string[]): string {
  const used = new Set(usedNames);
  let name = base;
  for (let index = 2; used.has(name); index++) name = `${base} (${index})`;
  return name;
}

/**
 * State of `DuplicateDialog`: the name of the copy (by default, a free one derived from `source`)
 * and whether the slides are copied.
 */
export function useDuplicateForm(
  source: string,
  usedNames: readonly string[],
  onSubmit: (name: string, slides: boolean) => void,
) {
  const tr = useTranslation();
  const [value, setValue] = React.useState<string | null>(null);
  const [slides, setSlides] = React.useState(true);
  const current = value ?? makeUniqueName(tr.copyName$(source), usedNames);
  const name = current.trim();
  const isUsed = usedNames.includes(name);
  const isValid = name !== "" && !isUsed;

  return {
    value: current,
    setValue,
    slides,
    setSlides,
    isUsed,
    isValid,
    submit: () => {
      if (isValid) onSubmit(name, slides);
    },
  };
}
