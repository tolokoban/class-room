import { describe, expect, it } from "vitest";

import { PresentationSlide } from "@/service/calls/presentation";

import {
  EditorSlide,
  getNeighbour,
  insertSlide,
  makeEditorSlide,
  moveSlide,
  toPayload,
} from "./slides";

const slide = (key: number, markdown = ""): EditorSlide => ({
  key,
  markdown,
  activity: null,
  enabled: true,
});
const SLIDES = [1, 2, 3, 4].map((key) => slide(key));
const keys = (slides: EditorSlide[]) => slides.map(({ key }) => key).join("");

describe("slides", () => {
  it("should insert a slide after another one", () => {
    expect(keys(insertSlide(SLIDES, slide(9), 2))).toBe("12934");
    expect(keys(insertSlide(SLIDES, slide(9), null))).toBe("12349");
  });

  it("should move a slide", () => {
    expect(keys(moveSlide(SLIDES, 1, 3))).toBe("2314");
    expect(keys(moveSlide(SLIDES, 1, 4))).toBe("2341");
    expect(keys(moveSlide(SLIDES, 4, 0))).toBe("4123");
    expect(moveSlide(SLIDES, 2, 1)).toBe(SLIDES);
    expect(moveSlide(SLIDES, 2, 2)).toBe(SLIDES);
  });

  it("should find the slide to select after a deletion", () => {
    expect(getNeighbour(SLIDES, 2)).toBe(3);
    expect(getNeighbour(SLIDES, 4)).toBe(3);
    expect(getNeighbour([slide(1)], 1)).toBeNull();
  });

  it("should not save the placeholders of the uploads", () => {
    expect(toPayload([slide(1, "a <wait 1> b")], new Set(["<wait 1>"]))).toEqual([
      { markdown: "a  b", activity: null, enabled: true },
    ]);
  });

  it("should enable the slides of the drafts stored before `enabled` existed", () => {
    const legacy = { markdown: "", activity: null } as unknown as PresentationSlide;
    expect(makeEditorSlide(legacy).enabled).toBe(true);
    expect(makeEditorSlide({ ...legacy, enabled: false }).enabled).toBe(false);
  });
});
