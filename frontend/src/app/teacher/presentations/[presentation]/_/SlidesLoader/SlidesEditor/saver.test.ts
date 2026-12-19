import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PresentationSlide } from "@/service/calls/presentation";

import { SaveState, SlidesSaver } from "./saver";

const slides = (markdown: string): PresentationSlide[] => [
  { markdown, activity: null, enabled: true, tags: [] },
];

/** A saver whose requests last 100 ms, and fail while `failure` is defined. */
function makeSaver() {
  const test = {
    failure: undefined as string | undefined,
    sent: [] as Array<[number, string | null]>,
    states: [] as SaveState[],
  };
  const saver = new SlidesSaver<PresentationSlide[]>({
    revision: 7,
    isConflict: (error) => error === "conflict",
    onStateChange: (state) => test.states.push(state),
    save: async (revision, [slide]) => {
      test.sent.push([revision, slide.markdown]);
      await new Promise((resolve) => setTimeout(resolve, 100));
      if (test.failure) throw test.failure;
      return revision + 1;
    },
  });
  return { saver, test };
}

describe("SlidesSaver", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("should only save once the changes stop", async () => {
    const { saver, test } = makeSaver();
    saver.update(slides("a"));
    await vi.advanceTimersByTimeAsync(900);
    saver.update(slides("ab"));
    await vi.advanceTimersByTimeAsync(900);
    expect(test.sent).toEqual([]);
    expect(saver.unsaved).toEqual(slides("ab"));
    await vi.advanceTimersByTimeAsync(300);
    expect(test.sent).toEqual([[7, "ab"]]);
    expect(test.states.at(-1)).toBe("saved");
    expect(saver.unsaved).toBeNull();
  });

  it("should send one request at a time, with the last revision", async () => {
    const { saver, test } = makeSaver();
    saver.update(slides("a"));
    await vi.advanceTimersByTimeAsync(1050);
    saver.update(slides("b"));
    const done = saver.flush();
    expect(test.sent).toEqual([[7, "a"]]);
    await vi.advanceTimersByTimeAsync(300);
    await done;
    expect(test.sent).toEqual([
      [7, "a"],
      [8, "b"],
    ]);
    expect(saver.revision).toBe(9);
    expect(saver.unsaved).toBeNull();
  });

  it("should try again after an error, with the last changes", async () => {
    const { saver, test } = makeSaver();
    test.failure = "network";
    saver.update(slides("a"));
    await vi.advanceTimersByTimeAsync(1200);
    expect(test.states.at(-1)).toBe("error");
    expect(saver.unsaved).toEqual(slides("a"));
    test.failure = undefined;
    await vi.advanceTimersByTimeAsync(5200);
    expect(test.sent).toEqual([
      [7, "a"],
      [7, "a"],
    ]);
    expect(test.states.at(-1)).toBe("saved");
  });

  it("should stop after a conflict, without losing the changes", async () => {
    const { saver, test } = makeSaver();
    test.failure = "conflict";
    saver.update(slides("a"));
    await vi.advanceTimersByTimeAsync(1200);
    saver.update(slides("b"));
    await vi.advanceTimersByTimeAsync(60_000);
    expect(test.sent).toHaveLength(1);
    expect(test.states.at(-1)).toBe("conflict");
    expect(saver.unsaved).toEqual(slides("b"));
  });
});
