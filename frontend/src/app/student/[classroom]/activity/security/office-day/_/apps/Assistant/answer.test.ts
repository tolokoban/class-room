import { describe, expect, it } from "vitest";

import { summarize } from "./answer";

describe("office-day/assistant/summarize", () => {
  it("should summarize the text as bullet points", () => {
    expect(
      summarize(
        "Le client a commandé une chaise.\nElle ne lui convient pas du tout. Il veut être remboursé !",
      ),
    ).toBe(
      "- Le client a commandé une chaise.\n- Elle ne lui convient pas du tout.\n- Il veut être remboursé !",
    );
  });
  it("should keep only the first sentences", () => {
    const text = "Un. Deux. Trois. Quatre. Cinq. Six. Sept. Huit.";
    expect(summarize(text)?.split("\n")).toHaveLength(6);
  });
  it("should give nothing for an empty text", () => {
    expect(summarize("   \n ")).toBeNull();
  });
});
