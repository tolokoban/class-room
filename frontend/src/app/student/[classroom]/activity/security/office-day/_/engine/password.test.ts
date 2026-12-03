import { describe, expect, it } from "vitest";

import { checkPassword, isStrongPassword } from "./password";

const TEMP = "Bienvenue2026!";

describe("office-day/engine/password", () => {
  it("should accept a strong password", () => {
    expect(isStrongPassword(checkPassword("Tortue-Verte_Saute42", TEMP))).toBe(true);
  });
  it("should refuse the temporary password", () => {
    expect(checkPassword(TEMP, TEMP)).not.toContain("not-temporary");
  });
  it("should refuse short passwords", () => {
    expect(checkPassword("Ab1!xyz", TEMP)).not.toContain("length");
  });
  it("should refuse personal information", () => {
    expect(checkPassword("CamilleSuperForte!9", TEMP)).not.toContain("no-personal-info");
    expect(checkPassword("Lémanis-Ergo-Forte!9", TEMP)).not.toContain("no-personal-info");
  });
  it("should refuse common passwords", () => {
    expect(checkPassword("Password123!", TEMP)).not.toContain("not-common");
    expect(checkPassword("azerty", TEMP)).not.toContain("not-common");
  });
  it("should check the variety", () => {
    expect(checkPassword("toutenminusculeslongtemps", TEMP)).not.toContain("variety");
    expect(checkPassword("Tout en minuscules 42", TEMP)).toContain("variety");
  });
});
