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

/**
 * The three rotations of the initial animation:
 * `sectors`, then back in the other direction, then again in the direction of `sectors`.
 * The second and third rotations have a random number of sectors, between 1 and `|sectors| - 1`.
 * @param sectors First rotation, in sectors of 30 degrees. Can be negative.
 * If `|sectors|` is lower than 2, the second and third rotations are 0.
 */
export function makeInitialSequence(sectors: number): [number, number, number] {
  const direction = Math.sign(sectors);
  const count = Math.abs(sectors);
  // Uniform random integer from 1 to `count - 1`, or 0 if there is none.
  const random = () => (count < 2 ? 0 : 1 + Math.floor(Math.random() * (count - 1)));
  return [sectors, -direction * random(), direction * random()];
}
