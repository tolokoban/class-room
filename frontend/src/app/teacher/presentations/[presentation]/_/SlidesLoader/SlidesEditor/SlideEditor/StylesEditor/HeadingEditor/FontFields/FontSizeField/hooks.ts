import React from "react";

/** Limits of the size of a title, in percent (the same as `sanitizeSlideStyle()`). */
export const MIN_PERCENT = 25;
export const MAX_PERCENT = 1000;

/**
 * State of `FontSizeField`: the text of the input. It is kept as typed, because the sizes
 * that are being typed are often not valid yet (`1` and `15` before `150`): only the valid
 * ones are sent to `onChange`. The text is updated when the value changes from the outside
 * (reset, another title…), and when the input loses the focus (an invalid text is dropped).
 * @param value In `em`, or `undefined` for the default value.
 */
export function useFontSizeField(
  value: number | undefined,
  onChange: (value: number | undefined) => void,
) {
  const [text, setText] = React.useState(() => formatPercent(value));
  React.useEffect(() => {
    if (parsePercent(text) !== value) setText(formatPercent(value));
    // Only when the value changes: `text` may be an unfinished size.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return {
    text,
    handleChange: (event: React.ChangeEvent<HTMLInputElement>) => {
      setText(event.target.value);
      const size = parsePercent(event.target.value);
      if (size !== null) onChange(size);
    },
    handleBlur: () => setText(formatPercent(value)),
  };
}

/** @returns A size in `em` as a percentage, without the unit (`1.5` → `150`), or "" for `undefined`. */
export function formatPercent(size: number | undefined): string {
  return size === undefined ? "" : String(Math.round(size * 100));
}

/**
 * @returns The size in `em` of a percentage (`150` → `1.5`, rounded to the percent),
 * `undefined` for an empty text, or `null` if it is not a valid size.
 */
export function parsePercent(text: string): number | undefined | null {
  if (text.trim() === "") return undefined;

  const percent = Math.round(Number(text));
  if (!Number.isFinite(percent) || percent < MIN_PERCENT || percent > MAX_PERCENT) return null;

  return percent / 100;
}
