import { fitView, zoomView } from "./hooks";

describe("ImageViewer/hooks", () => {
  it("should fit and center a large image, without enlarging a small one", () => {
    expect(fitView({ width: 200, height: 100 }, { width: 400, height: 400 })).toEqual({
      scale: 0.25,
      x: 50,
      y: 0,
    });
    expect(fitView({ width: 200, height: 100 }, { width: 20, height: 10 })).toEqual({
      scale: 1,
      x: 90,
      y: 45,
    });
  });

  it("should zoom around a point, within the limits", () => {
    const view = { scale: 1, x: 10, y: 20 };
    // The point (30, 40) of the viewport stays at the same place.
    expect(zoomView(view, 30, 40, 2, 0.5)).toEqual({ scale: 2, x: -10, y: 0 });
    expect(zoomView(view, 30, 40, 0.1, 0.5).scale).toBe(0.5);
    expect(zoomView(view, 30, 40, 100, 0.5).scale).toBe(16);
  });
});
