import { describe, expect, it } from "vitest";

import { checkGraph, findReadySteps, randomStepDelay } from "./graph";

const STEPS = [
  { id: "a", after: [] },
  { id: "b", after: ["a"] },
  { id: "c", after: ["a"] },
  { id: "d", after: ["b", "c"] },
];

describe("office-day/engine/graph", () => {
  it("should start with the steps without predecessors", () => {
    expect(findReadySteps(STEPS, {})).toEqual(["a"]);
  });
  it("should start several steps at once", () => {
    expect(findReadySteps(STEPS, { a: { status: "done" } })).toEqual(["b", "c"]);
  });
  it("should wait for all the predecessors", () => {
    expect(
      findReadySteps(STEPS, {
        a: { status: "done" },
        b: { status: "done" },
        c: { status: "running" },
      }),
    ).toEqual([]);
    expect(
      findReadySteps(STEPS, {
        a: { status: "done" },
        b: { status: "done" },
        c: { status: "done" },
      }),
    ).toEqual(["d"]);
  });
  it("should accept a valid graph", () => {
    expect(checkGraph(STEPS)).toEqual([]);
  });
  it("should detect unknown ids, duplicates and cycles", () => {
    expect(checkGraph([{ id: "a", after: ["z"] }])).toHaveLength(1);
    expect(
      checkGraph([
        { id: "a", after: [] },
        { id: "a", after: [] },
      ]),
    ).toHaveLength(1);
    expect(
      checkGraph([
        { id: "a", after: ["b"] },
        { id: "b", after: ["a"] },
      ]),
    ).toHaveLength(2);
  });
  it("should draw delays between 10 and 50 seconds", () => {
    expect(randomStepDelay(() => 0)).toBe(10);
    expect(randomStepDelay(() => 0.9999)).toBe(50);
  });
});
