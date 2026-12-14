import { clampView, zoomAt } from "./hooks";

/** A fake element of 800x600 pixels, at (100, 50) in the page. */
const ELEMENT = {
  getBoundingClientRect: () => ({ left: 100, top: 50, width: 800, height: 600 }),
} as unknown as HTMLElement;

describe("ZoomableScreen/hooks", () => {
  it("should keep the clicked point at the same position", () => {
    // Local point (300, 200): after `scale(2)`, it goes to (600 + x, 400 + y).
    const view = zoomAt(ELEMENT, 400, 250);
    expect(view).toEqual({ zoomed: true, x: -300, y: -200 });
    expect(2 * 300 + view.x).toBe(300);
    expect(2 * 200 + view.y).toBe(200);
  });

  it("should keep the content covering the element", () => {
    expect(clampView(ELEMENT, 50, -5000)).toEqual({ zoomed: true, x: 0, y: -600 });
    // Clicks in the corners do not need clamping.
    expect(zoomAt(ELEMENT, 900, 650)).toEqual({ zoomed: true, x: -800, y: -600 });
    expect(zoomAt(ELEMENT, 100, 50)).toEqual({ zoomed: true, x: 0, y: 0 });
  });
});
