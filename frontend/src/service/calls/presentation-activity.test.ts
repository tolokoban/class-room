import { describe, expect, it } from "vitest";

import {
  makePresentationActivityCode,
  parsePresentationActivityCode,
} from "./presentation-activity";

describe("makePresentationActivityCode()", () => {
  it("should hold the presentation and the page", () => {
    expect(makePresentationActivityCode(12, 3)).toBe("presentation/12/3");
  });
});

describe("parsePresentationActivityCode()", () => {
  it("should be the opposite of makePresentationActivityCode()", () => {
    expect(parsePresentationActivityCode(makePresentationActivityCode(12, 3))).toEqual({
      presentationId: 12,
      page: 3,
    });
  });
  it("should reject the other activities", () => {
    expect(parsePresentationActivityCode("AI/RAG")).toBeNull();
    expect(parsePresentationActivityCode("presentation/12")).toBeNull();
    expect(parsePresentationActivityCode("presentation/x/1")).toBeNull();
    expect(parsePresentationActivityCode(null)).toBeNull();
    expect(parsePresentationActivityCode(undefined)).toBeNull();
  });
});
