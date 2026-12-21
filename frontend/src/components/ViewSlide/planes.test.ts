import { describe, expect, it } from "vitest";

import {
  formatPlaneLength,
  getPlaneCss,
  getPlanesStyles,
  parsePlaneLength,
  sanitizePlanes,
} from "./planes";
import { mergeHeadingsStyles, resolveSlideStyle, sanitizeSlideStyle } from "./style";

const resolve = (url: string) => (url === "image:12" ? "https://x/12.webp" : undefined);

describe("sanitizePlanes", () => {
  it("should keep only the valid planes and attributes", () => {
    expect(
      sanitizePlanes([
        { fill: "#ff0000", opacity: 0.5, left: "10cqw", top: "-5%", width: "20px", x: 1 },
        { fill: "image:12", mode: "contain", opacity: 2, height: "50cqmin" },
        { fill: "red" },
        { fill: "url(evil)" },
        { fill: "image:3", mode: "repeat", right: "1e3%", bottom: "2000%" },
        "nope",
      ]),
    ).toEqual([
      { fill: "#ff0000", opacity: 0.5, left: "10cqw", top: "-5%" },
      { fill: "image:12", mode: "contain", height: "50cqmin" },
      { fill: "image:3" },
    ]);
  });

  it("should keep the markdown and the CSS of the markdown planes only", () => {
    expect(
      sanitizePlanes([
        { fill: "markdown", markdown: "# Hi", css: "color: red; } body { x: 1", top: "5%" },
        { fill: "markdown", markdown: "", css: 3, clickable: true },
        { fill: "markdown", clickable: "yes" },
        { fill: "#000000", markdown: "# Hi", css: "color: red" },
      ]),
    ).toEqual([
      { fill: "markdown", markdown: "# Hi", css: "color: red;  body { x: 1}", top: "5%" },
      { fill: "markdown", clickable: true },
      { fill: "markdown" },
      { fill: "#000000" },
    ]);
  });

  it("should accept the size auto for the markdown planes only", () => {
    expect(
      sanitizePlanes([
        { fill: "markdown", width: "auto", height: "auto", left: "auto" },
        { fill: "#000000", width: "auto", height: "10%" },
      ]),
    ).toEqual([
      { fill: "markdown", width: "auto", height: "auto" },
      { fill: "#000000", height: "10%" },
    ]);
  });

  it("should return an empty list for anything else than an array", () => {
    expect(sanitizePlanes({ fill: "#000000" })).toEqual([]);
  });
});

describe("parsePlaneLength / formatPlaneLength", () => {
  it("should only accept the units of the slide", () => {
    expect(parsePlaneLength("12.5cqmax")).toEqual({ value: 12.5, unit: "cqmax" });
    expect(parsePlaneLength("-3%")).toEqual({ value: -3, unit: "%" });
    expect(parsePlaneLength("3vw")).toBeNull();
    expect(parsePlaneLength("3")).toBeNull();
  });

  it("should write the length", () => {
    expect(formatPlaneLength(-0, "cqw")).toBe("0cqw");
    expect(formatPlaneLength(1.5, "%")).toBe("1.5%");
  });
});

describe("getPlanesStyles", () => {
  it("should give a rule for each markdown plane with CSS", () => {
    expect(
      getPlanesStyles(
        [
          { fill: "markdown", css: "color: red" },
          { fill: "#000000", css: "color: blue" },
          { fill: "markdown" },
          { fill: "markdown", css: "padding: 1em }" },
        ],
        "#x",
      ),
    ).toBe('#x > [data-plane="0"] {\ncolor: red\n}\n#x > [data-plane="3"] {\npadding: 1em \n}');
  });

  it("should return undefined when there is no CSS", () => {
    expect(getPlanesStyles([{ fill: "#000000" }, { fill: "markdown" }], "#x")).toBeUndefined();
  });
});

describe("getPlaneCss", () => {
  it("should have no background for markdown", () => {
    expect(getPlaneCss({ fill: "markdown", opacity: 0.5, width: "50%" }, resolve)).toEqual({
      left: "0",
      width: "50%",
      top: "0",
      bottom: "0",
      opacity: "0.5",
      pointerEvents: "none",
    });
  });

  it("should place a plane of size auto like a sized one", () => {
    expect(
      getPlaneCss({ fill: "markdown", right: "2%", width: "auto", height: "auto" }, resolve),
    ).toEqual({
      right: "2%",
      width: "auto",
      top: "0",
      height: "auto",
      pointerEvents: "none",
    });
  });

  it("should let a clickable markdown plane receive the clicks", () => {
    expect(getPlaneCss({ fill: "markdown", clickable: true }, resolve).pointerEvents).toBe("auto");
  });

  it("should cover the whole slide by default", () => {
    expect(getPlaneCss({ fill: "#123456" }, resolve)).toEqual({
      left: "0",
      right: "0",
      top: "0",
      bottom: "0",
      background: "#123456",
    });
  });

  it("should place a sized plane from its end when only the end is given", () => {
    const plane = { fill: "image:12", right: "2cqw", bottom: "2cqh", width: "10cqw", opacity: 0.8 };
    expect(getPlaneCss(plane, resolve)).toEqual({
      right: "2cqw",
      width: "10cqw",
      top: "0",
      bottom: "2cqh",
      opacity: "0.8",
      backgroundImage: 'url("https://x/12.webp")',
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    });
  });

  it("should place a sized plane from its start otherwise", () => {
    expect(
      getPlaneCss({ fill: "image:7", mode: "stretch", left: "5%", height: "50%" }, resolve),
    ).toEqual({
      left: "5%",
      right: "0",
      top: "0",
      height: "50%",
      backgroundImage: 'url("image:7")',
      backgroundSize: "100% 100%",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    });
  });
});

describe("planes of the styles", () => {
  it("should be sanitized in the default style and in the layers", () => {
    expect(
      sanitizeSlideStyle({
        backgrounds: [{ fill: "#000000" }, { fill: "bad" }],
        overlays: [],
        layers: [{ rules: ["+A"], overlays: [{ fill: "image:1", width: "10cqw" }] }],
      }),
    ).toEqual({
      backgrounds: [{ fill: "#000000" }],
      layers: [{ rules: ["+A"], overlays: [{ fill: "image:1", width: "10cqw" }] }],
    });
  });

  it("should add the planes of the matching layers above the default ones", () => {
    const style = {
      backgrounds: [{ fill: "#000000" }],
      layers: [{ rules: ["+A"], backgrounds: [{ fill: "#ffffff" }] }],
    };
    expect(resolveSlideStyle(style, ["A"])?.backgrounds).toEqual([
      { fill: "#000000" },
      { fill: "#ffffff" },
    ]);
    expect(resolveSlideStyle(style, [])?.backgrounds).toEqual([{ fill: "#000000" }]);
    expect(mergeHeadingsStyles({}, {})).toEqual({});
  });
});
