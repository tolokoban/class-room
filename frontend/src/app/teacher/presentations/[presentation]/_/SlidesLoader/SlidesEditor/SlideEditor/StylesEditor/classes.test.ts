import { describe, expect, it, vi } from "vitest";

import { HeadingsStyle } from "@/components/ViewSlide";

import {
  addStyleClass,
  checkNewClassName,
  getClassName,
  getEditedCss,
  normalizeClassName,
  removeStyleClass,
  setEditedCss,
  toClassItem,
} from "./classes";

// The barrel of `ViewSlide` loads `@tolokoban/ui`, that needs a DOM: only its styles are needed.
vi.mock("@/components/ViewSlide", () => import("@/components/ViewSlide/style"));

const STYLE: HeadingsStyle = {
  page: "color: red",
  classes: [
    { name: "a", css: "color: blue" },
    { name: "b", css: "" },
  ],
};

describe("classes", () => {
  it("should convert the names of the classes to items, and back", () => {
    expect(toClassItem("jaune")).toBe(".jaune");
    expect(getClassName(".jaune")).toBe("jaune");
    expect(getClassName("page")).toBeNull();
    expect(getClassName(1)).toBeNull();
    expect(normalizeClassName("  ..jaune ")).toBe("jaune");
  });

  it("should check the name of a new class", () => {
    expect(checkNewClassName(STYLE, "")).toBe("empty");
    expect(checkNewClassName(STYLE, "1a")).toBe("invalid");
    expect(checkNewClassName(STYLE, "a")).toBe("exists");
    expect(checkNewClassName(STYLE, "c")).toBeNull();
  });

  it("should add and remove classes", () => {
    expect(addStyleClass(STYLE, "c").classes?.map(({ name }) => name)).toEqual(["a", "b", "c"]);
    expect(addStyleClass(STYLE, "a")).toBe(STYLE);
    expect(removeStyleClass(STYLE, "a").classes).toEqual([{ name: "b", css: "" }]);
    expect(removeStyleClass({ classes: [{ name: "a", css: "" }] }, "a")).toEqual({});
  });

  it("should edit the CSS of the page or of a class", () => {
    expect(getEditedCss(STYLE, null)).toBe("color: red");
    expect(getEditedCss(STYLE, "a")).toBe("color: blue");
    expect(setEditedCss(STYLE, null, " ")).toEqual({ classes: STYLE.classes });
    expect(setEditedCss(STYLE, "b", "gap: 0").classes?.[1]).toEqual({ name: "b", css: "gap: 0" });
    expect(setEditedCss(STYLE, "z", "gap: 0")).toBe(STYLE);
  });
});
