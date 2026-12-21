import { describe, expect, it, vi } from "vitest";

import { MAX_PLANES } from "@/components/ViewSlide";

import { changeLayerStyle } from "../layers";
import {
  addPlane,
  changePlane,
  movePlane,
  removePlane,
  setPlaneAttribute,
  setPlanes,
} from "./planes";

// The index of `ViewSlide` imports its components: they need a DOM.
vi.mock("@/components/ViewSlide", async () => ({
  ...(await import("@/components/ViewSlide/style")),
  ...(await import("@/components/ViewSlide/planes")),
}));

const A = { fill: "#000000" };
const B = { fill: "image:1" };
const C = { fill: "#ffffff" };

describe("planes of a style", () => {
  it("should add a plane at the end, unless the list is full", () => {
    expect(addPlane({ page: "x" }, "overlays", "#000000")).toEqual({
      page: "x",
      overlays: [A],
    });
    const full = { backgrounds: Array.from({ length: MAX_PLANES }, () => A) };
    expect(addPlane(full, "backgrounds", "#ffffff")).toBe(full);
  });

  it("should remove the attribute with the last plane", () => {
    expect(removePlane({ backgrounds: [A], page: "x" }, "backgrounds", 0)).toEqual({ page: "x" });
    expect(setPlanes({ overlays: [A] }, "overlays", [])).toEqual({});
  });

  it("should change one plane", () => {
    expect(
      changePlane({ backgrounds: [A, B] }, "backgrounds", 1, (plane) => ({
        ...plane,
        opacity: 0.5,
      })),
    ).toEqual({ backgrounds: [A, { ...B, opacity: 0.5 }] });
  });

  it("should swap a plane with its neighbour", () => {
    expect(movePlane({ backgrounds: [A, B, C] }, "backgrounds", 0, 1)).toEqual({
      backgrounds: [B, A, C],
    });
    expect(movePlane({ backgrounds: [A, B, C] }, "backgrounds", 2, -1)).toEqual({
      backgrounds: [A, C, B],
    });
    const style = { backgrounds: [A, B] };
    expect(movePlane(style, "backgrounds", 1, 1)).toBe(style);
  });

  it("should set or remove an attribute", () => {
    expect(setPlaneAttribute({ ...B, mode: "contain" }, "mode", undefined)).toEqual(B);
    expect(setPlaneAttribute(B, "left", "10%")).toEqual({ ...B, left: "10%" });
  });

  it("should keep the planes when a layer is changed", () => {
    const style = { layers: [{ rules: ["+A"], overlays: [A] }] };
    expect(
      changeLayerStyle(style, "+A", (layer) => addPlane(layer, "backgrounds", C.fill)),
    ).toEqual({ layers: [{ rules: ["+A"], overlays: [A], backgrounds: [C] }] });
  });
});
