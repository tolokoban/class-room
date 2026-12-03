import { describe, expect, it } from "vitest";

import { containsFact } from "./facts";

describe("office-day/engine/facts", () => {
  it("should ignore the separators", () => {
    expect(containsFact("Le prix est de CHF 1'234.50.", ["1234.50"])).toBe(true);
    expect(containsFact("Prix : 1 234,50 francs", ["1234.50"])).toBe(true);
    expect(containsFact("Numéro de suivi : 99.00.123456.78901234", ["990012345678901234"])).toBe(
      true,
    );
    expect(containsFact("Le prix est de CHF 489.-", ["1234.50", "1'234.50"])).toBe(false);
  });
});
