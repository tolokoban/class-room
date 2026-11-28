import type { PainterWheelOptions } from "./PainterWheel";

/** Number of possible positions of a pin: from 0 to 10. */
const PIN_POSITIONS = 11;

/**
 * The three wheels of the lock, from front to back, with random pins:
 * - red at Z = +2.5, with only a back pin,
 * - green at Z = 0, with a front and a back pin,
 * - blue at Z = -2.5, with only a front pin.
 *
 * Two facing pins of neighbour wheels never have the same value:
 * `red.back !== green.front` and `green.back !== blue.front`.
 */
export function makeRandomWheels(): PainterWheelOptions[] {
  const redBack = randomPin();
  const greenFront = randomPin(redBack);
  const greenBack = randomPin();
  const blueFront = randomPin(greenBack);
  return [
    { color: "#d04040", position: [0, 0, +4], pin: { back: redBack } },
    { color: "#40b050", position: [0, 0, 0], pin: { front: greenFront, back: greenBack } },
    { color: "#88ccff", position: [0, 0, -4], pin: { front: blueFront } },
  ];
}

/**
 * Uniform random integer from 0 to 10 (included).
 * @param forbidden If defined, this value is never returned.
 */
function randomPin(forbidden?: number): number {
  if (forbidden === undefined) return Math.floor(Math.random() * PIN_POSITIONS);

  // Pick among the 10 other values, then skip the forbidden one.
  const value = Math.floor(Math.random() * (PIN_POSITIONS - 1));
  return value < forbidden ? value : value + 1;
}
