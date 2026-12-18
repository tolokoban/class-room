import { describe, expect, it } from "vitest";

import { makeJpegPdf } from "./pdf";

/** @returns The PDF as a string (one char per byte), and its bytes. */
async function read(blob: Blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  return { bytes, text: String.fromCharCode(...bytes) };
}

describe("makeJpegPdf()", () => {
  const JPEG_A = new Uint8Array([0xff, 0xd8, 1, 2, 3, 0xff, 0xd9]);
  const JPEG_B = new Uint8Array([0xff, 0xd8, 4, 5, 0xff, 0xd9]);

  it("should have one landscape page per image, with the ratio of the images", async () => {
    const { text } = await read(makeJpegPdf([JPEG_A, JPEG_B], 1920, 1080));
    expect(text.startsWith("%PDF-1.4\n")).toBe(true);
    expect(text).toContain("/Count 2");
    expect(text.match(/\/MediaBox \[0 0 1440 810\]/g)).toHaveLength(2);
    expect(text).toContain("/Width 1920 /Height 1080");
    expect(text.trimEnd().endsWith("%%EOF")).toBe(true);
  });

  it("should embed the JPEG bytes unchanged", async () => {
    const { text } = await read(makeJpegPdf([JPEG_A], 1920, 1080));
    expect(text).toContain(`/Length 7 >>\nstream\n${String.fromCharCode(...JPEG_A)}\nendstream`);
  });

  it("should point the cross-reference table to each object", async () => {
    const { text } = await read(makeJpegPdf([JPEG_A, JPEG_B], 1920, 1080));
    const start = Number(/startxref\n(\d+)/.exec(text)?.[1]);
    expect(text.slice(start, start + 5)).toBe("xref\n");
    const entries = [...text.slice(start).matchAll(/^(\d{10}) 00000 n $/gm)];
    // Catalog, pages, and 3 objects per page.
    expect(entries).toHaveLength(8);
    entries.forEach(([, offset], index) => {
      expect(text.slice(Number(offset)).startsWith(`${index + 1} 0 obj\n`)).toBe(true);
    });
  });
});
