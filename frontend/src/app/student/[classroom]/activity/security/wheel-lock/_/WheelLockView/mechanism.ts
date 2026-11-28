/** Number of sectors of 30 degrees in a full turn of a wheel. */
export const SECTORS_PER_TURN = 12;

export interface MechanismWheel {
  /** Current rotation of the wheel, as an integer number of sectors. */
  sector: number;
  pin?: {
    /** Integer from 0 to 10. No pin on the front face if undefined. */
    front?: number;
    /** Integer from 0 to 10. No pin on the back face if undefined. */
    back?: number;
  };
}

/**
 * For each pair of neighbour wheels (`wheels[i]` and `wheels[i + 1]`), compute how many sectors
 * `wheels[i]` can rotate in `direction` before its back pin touches the front pin of `wheels[i + 1]`.
 * After that, every further step of `wheels[i]` pushes `wheels[i + 1]` by one step.
 *
 * A pin is exactly one sector wide and sits at sector `wheel.sector + pin + 1`:
 * two facing pins touch when they are one sector apart.
 * The result is `Infinity` for a pair that misses one of the two pins.
 *
 * Caveat: the two facing pins must not be in the same sector (they would overlap),
 * otherwise the result is meaningless.
 * @returns Array of `wheels.length - 1` values, from 0 to 10 (or `Infinity`).
 */
export function computeFreeSteps(wheels: MechanismWheel[], direction: 1 | -1): number[] {
  const result: number[] = [];
  for (let index = 0; index < wheels.length - 1; index++) {
    const driver = wheels[index];
    const driven = wheels[index + 1];
    const back = driver.pin?.back;
    const front = driven.pin?.front;
    if (back === undefined || front === undefined) {
      result.push(Infinity);
      continue;
    }
    const driverPin = driver.sector + back + 1;
    const drivenPin = driven.sector + front + 1;
    // Distance between the pins, in the direction of the motion: from 1 to 11.
    const distance = mod(direction * (drivenPin - driverPin), SECTORS_PER_TURN);
    result.push(distance - 1);
  }
  return result;
}

/**
 * Number of sectors (not necessarily an integer) travelled by each wheel
 * when the first one has travelled `steps` sectors.
 * @param steps Progress of the first wheel, in sectors. Must be positive or zero:
 * the direction is the one given to `computeFreeSteps()`.
 * @param freeSteps Result of `computeFreeSteps()` at the start of the rotation.
 */
export function computeProgress(steps: number, freeSteps: number[]): number[] {
  const result = [steps];
  let previous = steps;
  for (const free of freeSteps) {
    previous = Math.max(0, previous - free);
    result.push(previous);
  }
  return result;
}

/** Modulo that is always positive or zero (unlike `%` with negative numbers). */
export function mod(value: number, modulo: number): number {
  return ((value % modulo) + modulo) % modulo;
}
