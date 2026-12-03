import { type Cells, cellKey, COLUMNS, ROWS } from "./Sheet/engine/address";
import { getMerges, type SheetFormat, withMerges } from "./Sheet/engine/format";

/**
 * Write a sheet as an exercise, ready to be pasted in `exercises.ts`.
 * Cells are sorted row by row. The merged cells, if any, go in `expectedFormat`.
 */
export function exerciseCode(cells: Cells, format?: SheetFormat): string {
  const lines = [
    `  ex${Math.floor(Math.random() * 1e12).toString(36)}: {`,
    "    title: {",
    '      fr: "",',
    '      en: "",',
    '      de: "",',
    '      it: "",',
    "    },",
    "    expected: {",
  ];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLUMNS; col++) {
      const key = cellKey({ col, row });
      const raw = cells[key];
      if (raw !== undefined) lines.push(`      ${key}: ${JSON.stringify(raw)},`);
    }
  }
  lines.push("    },");
  // Normalized: sorted, without the invalid ranges.
  const { merges } = withMerges(undefined, getMerges(format));
  if (merges) lines.push(`    expectedFormat: { merges: ${JSON.stringify(merges)} },`);
  lines.push("  },", "");
  return lines.join("\n");
}
