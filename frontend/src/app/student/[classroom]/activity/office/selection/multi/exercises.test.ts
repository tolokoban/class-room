import { describe, expect, it } from "vitest";

import { applyClick, maskOf } from "../_/explorer";
import { FILES } from "../_/files";
import { solve } from "../_/solver";
import { initialState } from "../_/state";
import { EXERCISES } from "./exercises";
import { PAGES } from "./pages";

describe("multi-selection exercises", () => {
  for (const [id, exercise] of Object.entries(EXERCISES)) {
    it(`should have an optimal solution for "${id}"`, () => {
      const start = initialState(exercise);
      const target = maskOf(exercise.expected);
      const end = exercise.solution.reduce(applyClick, start);
      expect(end.mask).toBe(target);
      expect(solve(start, target, FILES.length, exercise.solution.length)).toBe(
        exercise.solution.length,
      );
    });
  }

  it("should use every exercise in exactly one page", () => {
    const used = PAGES.flatMap((page) => (page.kind === "exercises" ? page.exercises : []));
    expect(used.toSorted()).toEqual(Object.keys(EXERCISES).toSorted());
  });
});
