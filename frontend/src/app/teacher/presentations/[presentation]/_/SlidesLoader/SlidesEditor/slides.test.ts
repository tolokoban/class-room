import { describe, expect, it } from "vitest";

import { PresentationSlide } from "@/service/calls/presentation";
import { sanitizeSlideTag } from "@/service/calls/presentation-tags";

import { addTag } from "./SlideList/TagsDialog/hooks";
import { findMatches } from "./TagInput/hooks";
import {
  changeTags,
  collectTags,
  duplicateSlides,
  EditorSlide,
  getNeighbour,
  insertSlide,
  makeEditorSlide,
  moveSlide,
  toPayload,
  updateSelection,
} from "./slides";

const slide = (key: number, markdown = "", tags: string[] = []): EditorSlide => ({
  key,
  markdown,
  activity: null,
  enabled: true,
  tags,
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
    expect(getNeighbour(SLIDES, [2])).toBe(3);
    expect(getNeighbour(SLIDES, [4])).toBe(3);
    expect(getNeighbour([slide(1)], [1])).toBeNull();
    expect(getNeighbour(SLIDES, [1, 3])).toBe(4);
    expect(getNeighbour(SLIDES, [4, 2])).toBe(3);
    expect(getNeighbour(SLIDES, [2, 3, 4])).toBe(1);
    expect(getNeighbour(SLIDES, [1, 2, 3, 4])).toBeNull();
  });

  it("should duplicate the selection after its last slide", () => {
    const { slides, copies } = duplicateSlides(SLIDES, [3, 1]);
    expect(copies.map(({ markdown }) => markdown)).toEqual(["", ""]);
    const copyKeys = copies.map(({ key }) => key);
    expect(slides.map(({ key }) => key)).toEqual([1, 2, 3, ...copyKeys, 4]);
    expect(duplicateSlides(SLIDES, [9]).slides).toBe(SLIDES);
  });

  it("should update the selection with Ctrl and Shift", () => {
    expect(updateSelection(SLIDES, [2, 4], 3, "single")).toEqual([3]);
    expect(updateSelection(SLIDES, [2], 4, "toggle")).toEqual([2, 4]);
    // The next selected slide becomes the active one.
    expect(updateSelection(SLIDES, [2, 4], 2, "toggle")).toEqual([4]);
    // The last selected slide stays selected.
    expect(updateSelection(SLIDES, [2], 2, "toggle")).toEqual([2]);
    // The active slide stays the first one.
    expect(updateSelection(SLIDES, [3, 1], 1, "range")).toEqual([3, 1, 2]);
    expect(updateSelection(SLIDES, [2], 4, "range")).toEqual([2, 3, 4]);
    expect(updateSelection(SLIDES, [], 4, "range")).toEqual([4]);
  });

  it("should add and remove tags on several slides", () => {
    const slides = [slide(1, "", ["A", "B"]), slide(2, "", ["B", "C"]), slide(3, "", ["A"])];
    expect(collectTags(slides)).toEqual(["A", "B", "C"]);
    const changed = changeTags(slides, [1, 2], ["D", "A"], ["B"]);
    expect(changed.map(({ tags }) => tags)).toEqual([["A", "D"], ["C", "D", "A"], ["A"]]);
    expect(changed[2]).toBe(slides[2]);
    const many = Array.from({ length: 25 }, (_, index) => `T${index}`);
    expect(changeTags(slides, [3], many, [])[2].tags).toHaveLength(20);
  });

  it("should sanitize the tags", () => {
    expect(sanitizeSlideTag("Élève  deux_colonnes!")).toBe("ELEVE-DEUXCOLONNES");
    expect(sanitizeSlideTag("ça 2")).toBe("CA-2");
    expect(sanitizeSlideTag("x".repeat(40))).toHaveLength(32);
    expect(addTag(["A"], "b")).toEqual(["A", "B"]);
    expect(addTag(["A"], "a")).toEqual(["A"]);
    expect(addTag(["A"], "!")).toEqual(["A"]);
  });

  it("should suggest the tags that match the text", () => {
    const tags = ["COLUMNS", "TITLE", "TWO-COLUMNS", "TWO"];
    expect(findMatches(tags, "CO")).toEqual(["COLUMNS", "TWO-COLUMNS"]);
    expect(findMatches(tags, "TWO")).toEqual(["TWO-COLUMNS"]);
    expect(findMatches(tags, "")).toEqual(tags);
  });

  it("should not save the placeholders of the uploads", () => {
    expect(toPayload([slide(1, "a <wait 1> b")], new Set(["<wait 1>"]))).toEqual([
      { markdown: "a  b", activity: null, enabled: true, tags: [] },
    ]);
  });

  it("should enable the slides of the drafts stored before `enabled` existed", () => {
    const legacy = { markdown: "", activity: null } as unknown as PresentationSlide;
    expect(makeEditorSlide(legacy).enabled).toBe(true);
    expect(makeEditorSlide(legacy).tags).toEqual([]);
    expect(makeEditorSlide({ ...legacy, enabled: false }).enabled).toBe(false);
  });
});
