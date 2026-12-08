import { type Click } from "./explorer";

/** An exercise of selection in the fake file explorer. */
export interface Exercise {
  title: Record<string, string>;
  /** Indexes (starting at 0) of the files selected at the beginning. */
  initial: number[];
  /** File from which a `Shift`-click starts. Default to the first of `initial`. */
  anchor?: number;
  /** Indexes (starting at 0) of the files to select. */
  expected: number[];
  /** One of the shortest solutions. Its length must be checked by a test with the solver. */
  solution: Click[];
}

/** @returns The integers from `first` to `last` (both included). */
export function range(first: number, last: number): number[] {
  return Array.from({ length: last - first + 1 }, (_, index) => first + index);
}

/** @returns `files` without the `removed` ones. */
export function without(files: number[], ...removed: number[]): number[] {
  return files.filter((file) => !removed.includes(file));
}
