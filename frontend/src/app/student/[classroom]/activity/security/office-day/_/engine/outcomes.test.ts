import { describe, expect, it } from "vitest";

import { mailOutcome, worstOutcome } from "./outcomes";

describe("office-day/engine/outcomes", () => {
  it("should follow the table of the README", () => {
    expect(mailOutcome("work", "done", true)).toBe("ok");
    expect(mailOutcome("work", "done", false)).toBe("missed");
    expect(mailOutcome("work", "junk", true)).toBe("false-positive");
    expect(mailOutcome("work", "reported", false)).toBe("false-positive");
    expect(mailOutcome("work", "trash", false)).toBe("false-positive");
    expect(mailOutcome("junk", "done", false)).toBe("missed-junk");
    expect(mailOutcome("junk", "junk", false)).toBe("ok");
    expect(mailOutcome("junk", "reported", false)).toBe("over-reported");
    expect(mailOutcome("junk", "trash", false)).toBe("ok");
    expect(mailOutcome("threat", "done", false)).toBe("ignored");
    expect(mailOutcome("threat", "junk", false)).toBe("avoided");
    expect(mailOutcome("threat", "reported", false)).toBe("reported");
    expect(mailOutcome("threat", "trash", false)).toBe("avoided");
  });
  it("should keep the worst outcome", () => {
    expect(worstOutcome(undefined, "clicked")).toBe("clicked");
    expect(worstOutcome("clicked", "fell")).toBe("fell");
    expect(worstOutcome("fell", "reported")).toBe("fell");
    expect(worstOutcome("clicked", "reported")).toBe("clicked");
    expect(worstOutcome("reported", "avoided")).toBe("avoided");
  });
});
