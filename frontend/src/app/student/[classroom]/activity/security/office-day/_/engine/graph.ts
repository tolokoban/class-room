import type { StepRecord } from "../types";

/** The part of a step needed to compute the order of the scenario. */
export interface GraphStep {
  id: string;
  /** Ids of the steps that must be done before this one starts. */
  after: string[];
}

/**
 * @returns The ids of the steps that can be scheduled now: not scheduled/started yet,
 * and all their predecessors done. Steps without predecessors are ready at once.
 */
export function findReadySteps(
  steps: GraphStep[],
  records: Record<string, StepRecord | undefined>,
): string[] {
  return steps
    .filter((step) => !records[step.id])
    .filter((step) => step.after.every((id) => records[id]?.status === "done"))
    .map((step) => step.id);
}

/**
 * Check the consistency of a scenario.
 * @returns The list of the problems found (empty if the graph is valid):
 * duplicated ids, unknown predecessors and cycles.
 */
export function checkGraph(steps: GraphStep[]): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const step of steps) {
    if (ids.has(step.id)) errors.push(`Duplicated step "${step.id}".`);
    ids.add(step.id);
  }
  for (const step of steps) {
    for (const id of step.after) {
      if (!ids.has(id)) errors.push(`Step "${step.id}" comes after unknown step "${id}".`);
    }
  }
  // Kahn's algorithm: the steps that are never "ready" are in a cycle.
  const done = new Set<string>();
  let progress = true;
  while (progress) {
    progress = false;
    for (const step of steps) {
      if (done.has(step.id)) continue;
      if (step.after.every((id) => done.has(id) || !ids.has(id))) {
        done.add(step.id);
        progress = true;
      }
    }
  }
  for (const step of steps) {
    if (!done.has(step.id)) errors.push(`Step "${step.id}" is in a cycle.`);
  }
  return errors;
}

/**
 * @returns A random pause before a step starts, in seconds: between 10 and 50.
 */
export function randomStepDelay(random: () => number = Math.random): number {
  return 10 + Math.floor(random() * 41);
}
