import { isSelected } from "./explorer";

export interface SelectionHint {
  /** Index of the file in `FILES`. */
  file: number;
  /** `true` if the file should be selected, `false` if it should not. */
  missing: boolean;
}

/**
 * @returns The first file (in the order of the list) whose selection differs
 * between `mask` and `expected`, or `null` if both selections are the same.
 * @param fileCount Number of files of the list.
 */
export function findSelectionHint(
  mask: number,
  expected: number,
  fileCount: number,
): SelectionHint | null {
  for (let file = 0; file < fileCount; file++) {
    const selected = isSelected(mask, file);
    if (selected !== isSelected(expected, file)) return { file, missing: !selected };
  }
  return null;
}
