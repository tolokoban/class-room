import { EmailAddress } from "../types";

/** The fictional student who receives all the emails. */
export const STUDENT: EmailAddress = {
  name: "Camille Dupont",
  address: "camille.dupont@eduvaud.ch",
};

/**
 * Build the SVG markup of a fake QR code (it looks like one but cannot be scanned).
 * The pattern is deterministic: the same `seed` always gives the same picture.
 */
export function fakeQrCodeSvg(seed: number, size = 160): string {
  const n = 25;
  let state = seed;
  const random = () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
  const isFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
  const finder = (x: number, y: number) =>
    `<rect x="${x}" y="${y}" width="7" height="7" fill="#000"/>` +
    `<rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/>` +
    `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#000"/>`;
  const cells: string[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (!isFinder(x, y) && random() < 0.5) {
        cells.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="#000"/>`);
      }
    }
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${n + 2} ${n + 2}" width="${size}" height="${size}" shape-rendering="crispEdges">` +
    `<rect x="-1" y="-1" width="${n + 2}" height="${n + 2}" fill="#fff"/>` +
    finder(0, 0) +
    finder(n - 7, 0) +
    finder(0, n - 7) +
    cells.join("") +
    "</svg>"
  );
}
