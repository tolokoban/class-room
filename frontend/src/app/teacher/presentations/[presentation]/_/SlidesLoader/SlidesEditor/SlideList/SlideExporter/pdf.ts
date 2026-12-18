/** Points (the unit of PDF, 1/72 inch) per pixel, for a screen of 96 dpi. */
const POINTS_PER_PIXEL = 72 / 96;

/**
 * Make a PDF with one image per page, each page having the size of the image.
 * The images are embedded as they are (filter `DCTDecode`): there is no new compression.
 * Caveat: PDF can't hold WEBP or PNG images as they are: the images must be **baseline JPEG
 * in RGB**, like the ones of `canvas.toBlob(…, "image/jpeg")`, and all of them must be
 * `width` × `height` pixels (their content is not checked).
 * @param jpegs The bytes of the JPEG files, one per page.
 * @returns The PDF file.
 */
export function makeJpegPdf(jpegs: Uint8Array[], width: number, height: number): Blob {
  const pageWidth = round(width * POINTS_PER_PIXEL);
  const pageHeight = round(height * POINTS_PER_PIXEL);
  const writer = new PdfWriter();
  // Object 1 is the catalog, 2 is the tree of pages, then each page has 3 objects.
  const pageId = (page: number) => 3 + 3 * page;
  writer.object(1, "<< /Type /Catalog /Pages 2 0 R >>");
  const kids = jpegs.map((_, page) => `${pageId(page)} 0 R`).join(" ");
  writer.object(2, `<< /Type /Pages /Kids [${kids}] /Count ${jpegs.length} >>`);
  jpegs.forEach((jpeg, page) => {
    const id = pageId(page);
    writer.object(
      id,
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}]`,
      ` /Resources << /XObject << /Im0 ${id + 2} 0 R >> >> /Contents ${id + 1} 0 R >>`,
    );
    // The image is drawn on the whole page.
    writer.stream(id + 1, "", encode(`q ${pageWidth} 0 0 ${pageHeight} 0 0 cm /Im0 Do Q`));
    writer.stream(
      id + 2,
      `/Type /XObject /Subtype /Image /Width ${width} /Height ${height}` +
        " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode",
      jpeg,
    );
  });
  return writer.end(1);
}

/**
 * Writes the objects of a PDF file, and remembers their offsets for the cross-reference table.
 * The ids of the objects must go from 1 to N, without hole.
 */
class PdfWriter {
  private readonly parts: Uint8Array<ArrayBuffer>[] = [];
  private length = 0;
  private readonly offsets: number[] = [];

  constructor() {
    // The comment of the second line has bytes above 127: the file is binary.
    this.write("%PDF-1.4\n");
    this.write(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
  }

  object(id: number, ...content: Array<string | Uint8Array>) {
    this.offsets[id] = this.length;
    this.write(`${id} 0 obj\n`);
    for (const part of content) this.write(part);
    this.write("\nendobj\n");
  }

  /** @param dictionary The entries of the dictionary of the stream, without `/Length`. */
  stream(id: number, dictionary: string, data: Uint8Array) {
    const entries = [dictionary, `/Length ${data.length}`].filter((entry) => entry !== "");
    this.object(id, `<< ${entries.join(" ")} >>\nstream\n`, data, "\nendstream");
  }

  /** Write the cross-reference table and the trailer. */
  end(rootId: number): Blob {
    const start = this.length;
    const count = this.offsets.length;
    this.write(`xref\n0 ${count}\n0000000000 65535 f \n`);
    for (let id = 1; id < count; id++) {
      // Each entry is exactly 20 bytes long.
      this.write(`${String(this.offsets[id]).padStart(10, "0")} 00000 n \n`);
    }
    this.write(`trailer\n<< /Size ${count} /Root ${rootId} 0 R >>\nstartxref\n${start}\n%%EOF\n`);
    return new Blob(this.parts, { type: "application/pdf" });
  }

  private write(data: string | Uint8Array) {
    const bytes = typeof data === "string" ? encode(data) : new Uint8Array(data);
    this.parts.push(bytes);
    this.length += bytes.length;
  }
}

/** Encode ASCII text (the syntax of PDF). */
function encode(text: string): Uint8Array<ArrayBuffer> {
  return new TextEncoder().encode(text);
}

/** Round to 2 decimals: PDF numbers must not be written in exponential notation. */
function round(value: number): number {
  return Math.round(value * 100) / 100;
}
