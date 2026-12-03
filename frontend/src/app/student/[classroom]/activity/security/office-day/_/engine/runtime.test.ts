import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SCENARIO } from "../../day-1/_/scenario";
import type { DayResult } from "../types";
import { createResult, parseResult } from "./result";
import { DayRuntime } from "./runtime";

describe("office-day/engine/runtime", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("should store the new password in the saved result", () => {
    const saved: string[] = [];
    const runtime = new DayRuntime(
      SCENARIO,
      { classroomCode: "TEST", nickname: "Alice", canAskTeacher: true },
      null,
      (result: DayResult) => saved.push(JSON.stringify(result)),
    );
    runtime.start("windows");
    runtime.unlock("Bienvenue2026!");
    expect(runtime.changePassword("Bienvenue2026!", "Tortue-Verte_Saute42")).toBe(true);
    vi.advanceTimersByTime(1000);
    expect(parseResult(saved[saved.length - 1])?.password).toBe("Tortue-Verte_Saute42");
  });

  it("should recover a password missing in a result of an older version", () => {
    const storage = new Map<string, string>();
    vi.stubGlobal("sessionStorage", {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
    });
    storage.set(
      `office-day/${SCENARIO.activityCode}/TEST/Alice`,
      JSON.stringify({ password: "Secret-Tortue-42", bodies: {}, documents: {} }),
    );
    const old = createResult("windows", 510);
    old.world.passwordChanged = true;
    const saved: DayResult[] = [];
    new DayRuntime(
      SCENARIO,
      { classroomCode: "TEST", nickname: "Alice", canAskTeacher: true },
      old,
      (result) => saved.push(result),
    );
    vi.advanceTimersByTime(1000);
    expect(saved[saved.length - 1]?.password).toBe("Secret-Tortue-42");
    vi.unstubAllGlobals();
  });
});
