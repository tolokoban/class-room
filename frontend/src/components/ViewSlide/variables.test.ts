import { describe, expect, it } from "vitest";

import { type SlideSource } from "./deck";
import { getSlideVariables } from "./variables";

const DECK: SlideSource[] = [
  { markdown: "# Intro", tags: ["CHAPTER"] },
  { markdown: "Hidden", tags: ["CHAPTER"], disabled: true },
  { markdown: null, tags: ["EXERCISE"] },
  { markdown: "# Two", tags: ["CHAPTER", "EXERCISE"] },
  null,
  { markdown: "Only disabled", tags: ["DRAFT"], disabled: true },
];

describe("getSlideVariables()", () => {
  it("counts the enabled slides, the activities included", () => {
    expect(getSlideVariables(DECK, 0)).toEqual({
      "--slide-index": "0",
      "--slide-count": "4",
      "--tag-CHAPTER-index": "0",
      "--tag-CHAPTER-count": "2",
      "--tag-EXERCISE-count": "2",
      "--tag-DRAFT-count": "0",
    });
  });

  it("gives the indexes among the slides of each tag", () => {
    expect(getSlideVariables(DECK, 3)).toMatchObject({
      "--slide-index": "2",
      "--tag-CHAPTER-index": "1",
      "--tag-EXERCISE-index": "1",
    });
    expect(getSlideVariables(DECK, 2)).toMatchObject({
      "--slide-index": "1",
      "--tag-EXERCISE-index": "0",
    });
    expect(getSlideVariables(DECK, 2)).not.toHaveProperty("--tag-CHAPTER-index");
  });

  it("gives a disabled slide the indexes it would have if it was enabled", () => {
    expect(getSlideVariables(DECK, 1)).toMatchObject({
      "--slide-index": "1",
      "--tag-CHAPTER-index": "1",
    });
    expect(getSlideVariables(DECK, 5)).toMatchObject({
      "--slide-index": "4",
      "--tag-DRAFT-index": "0",
    });
  });

  it("counts a null source as an enabled slide without tags", () => {
    expect(getSlideVariables(DECK, 4)).toMatchObject({ "--slide-index": "3" });
  });

  it("returns no variable outside of the deck", () => {
    expect(getSlideVariables(DECK, 10)).toEqual({});
  });
});
