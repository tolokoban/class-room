import { describe, expect, it } from "vitest";

import { computeFreeSteps, computeProgress, type MechanismWheel } from "./mechanism";

/** Red (back pin), green (front and back pins) and blue (front pin), all at sector 0. */
function makeWheels(redBack: number, greenFront: number, greenBack: number, blueFront: number) {
  const wheels: MechanismWheel[] = [
    { sector: 0, pin: { back: redBack } },
    { sector: 0, pin: { front: greenFront, back: greenBack } },
    { sector: 0, pin: { front: blueFront } },
  ];
  return wheels;
}

describe("computeFreeSteps()", () => {
  it("should be 0 when the pins already touch in the direction of the motion", () => {
    const wheels = makeWheels(3, 4, 5, 4);
    expect(computeFreeSteps(wheels, +1)).toEqual([0, 10]);
    expect(computeFreeSteps(wheels, -1)).toEqual([10, 0]);
  });

  it("should take the rotation of the wheels into account", () => {
    const wheels = makeWheels(0, 5, 0, 5);
    wheels[0].sector = 2;
    wheels[1].sector = -1;
    // Red pin at 3, green front pin at 5: one free step forward.
    expect(computeFreeSteps(wheels, +1)[0]).toBe(1);
    expect(computeFreeSteps(wheels, -1)[0]).toBe(9);
  });

  it("should be Infinity when a pin is missing", () => {
    const wheels: MechanismWheel[] = [{ sector: 0 }, { sector: 0, pin: { front: 3 } }];
    expect(computeFreeSteps(wheels, +1)).toEqual([Infinity]);
  });
});

describe("computeProgress()", () => {
  it("should not move the next wheels before the contact", () => {
    expect(computeProgress(2, [3, 0])).toEqual([2, 0, 0]);
  });

  it("should push the next wheels in chain", () => {
    expect(computeProgress(12, [3, 4])).toEqual([12, 9, 5]);
    expect(computeProgress(4.5, [3, 1])).toEqual([4.5, 1.5, 0.5]);
  });

  it("should never push through a missing pin", () => {
    expect(computeProgress(12, [0, Infinity])).toEqual([12, 12, 0]);
  });
});
