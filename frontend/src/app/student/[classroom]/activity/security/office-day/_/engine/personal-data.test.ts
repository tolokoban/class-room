import { describe, expect, it } from "vitest";

import { findPersonalData } from "./personal-data";

const NAMES = ["Müller", "Rue des Alpes"];

describe("office-day/engine/personal-data", () => {
  it("should find nothing in an anonymized text", () => {
    expect(
      findPersonalData(
        "Résume ce texte : le client renvoie la chaise car elle ne lui convient pas.",
        NAMES,
      ),
    ).toEqual([]);
  });
  it("should find every category", () => {
    const text = [
      "Andreas Muller, Rue des Alpes 12, 1004 Lausanne",
      "andreas.muller@bluewin.ch, 079 123 45 67",
      "AVS 756.1234.5678.97, IBAN CH93 0076 2011 6238 5295 7",
      "né le 14.03.1968, hernie discale",
    ].join("\n");
    expect(findPersonalData(text, NAMES)).toEqual([
      "name",
      "address",
      "email",
      "phone",
      "avs",
      "iban",
      "birth-date",
      "health",
    ]);
  });
});
