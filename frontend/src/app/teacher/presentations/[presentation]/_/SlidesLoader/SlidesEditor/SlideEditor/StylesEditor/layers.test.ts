import { describe, expect, it, vi } from "vitest";

import { HeadingsStyle, SlideStyle } from "@/components/ViewSlide";

import { addLayer, changeLayerStyle, moveLayer, removeLayer } from "./layers";

// The barrel of `ViewSlide` loads `@tolokoban/ui`, that needs a DOM: only its styles are needed.
vi.mock("@/components/ViewSlide", () => import("@/components/ViewSlide/style"));

const STYLE: SlideStyle = {
  headings: { h1: { bold: false } },
  layers: [{ rules: ["+A"] }, { rules: ["+B", "-C"] }, { rules: ["-D"] }],
};

describe("layers", () => {
  it("should add a layer at the end, unless it already exists", () => {
    expect(addLayer(STYLE, ["+E"]).layers?.map(({ rules }) => rules)).toEqual([
      ["+A"],
      ["+B", "-C"],
      ["-D"],
      ["+E"],
    ]);
    expect(addLayer(STYLE, ["-C", "+B"])).toBe(STYLE);
    expect(addLayer(STYLE, [])).toBe(STYLE);
  });

  it("should remove a layer, and the attribute `layers` with the last one", () => {
    expect(removeLayer(STYLE, "+B -C").layers).toEqual([{ rules: ["+A"] }, { rules: ["-D"] }]);
    expect(removeLayer({ layers: [{ rules: ["+A"] }] }, "+A")).toEqual({});
  });

  it("should move a layer before the one at `gap`", () => {
    expect(moveLayer(STYLE, "-D", 0).layers?.map(({ rules }) => rules[0])).toEqual([
      "-D",
      "+A",
      "+B",
    ]);
    expect(moveLayer(STYLE, "+A", 3).layers?.map(({ rules }) => rules[0])).toEqual([
      "+B",
      "-D",
      "+A",
    ]);
    expect(moveLayer(STYLE, "+A", 1)).toBe(STYLE);
  });

  it("should change the titles of the default style or of a layer only", () => {
    const update = () => ({ headings: { h2: { italic: true } } });
    expect(changeLayerStyle(STYLE, null, update)).toEqual({
      headings: { h2: { italic: true } },
      layers: STYLE.layers,
    });
    expect(changeLayerStyle(STYLE, "+A", update).layers?.[0]).toEqual({
      rules: ["+A"],
      headings: { h2: { italic: true } },
    });
    expect(changeLayerStyle(STYLE, "+A", () => ({})).headings).toEqual(STYLE.headings);
  });

  it("should keep the CSS of the page when the titles change, and the other way round", () => {
    const style: SlideStyle = { page: "color: red", layers: [{ rules: ["+A"], page: "gap: 0" }] };
    expect(
      changeLayerStyle(style, null, (content) => ({
        ...content,
        headings: { h1: { bold: true } },
      })),
    ).toEqual({ ...style, headings: { h1: { bold: true } } });
    expect(changeLayerStyle(style, "+A", ({ page: _page, ...rest }) => rest).layers).toEqual([
      { rules: ["+A"] },
    ]);
  });

  it("should keep the vertical centering of the default style and of the layers", () => {
    const style: SlideStyle = { layers: [{ rules: ["+A"] }] };
    const uncenter = (content: HeadingsStyle) => ({ ...content, centered: false });
    expect(changeLayerStyle(style, null, uncenter)).toEqual({ ...style, centered: false });
    expect(changeLayerStyle(style, "+A", uncenter).layers).toEqual([
      { rules: ["+A"], centered: false },
    ]);
  });
});
