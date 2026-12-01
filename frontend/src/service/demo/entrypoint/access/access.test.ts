import { makeTestContext } from "../../testing";

const DAY = 86400;

describe("demo/access", () => {
  it("should add, list, extend and delete temporary accesses", async () => {
    const { ctx, call } = makeTestContext();
    const input = { title: "Atelier", activity: "AI/chess", password: "pw", days: 3 };
    const id = await call("access/add", input);
    expect(id).toMatch(/^[0-9a-f]{32}$/);
    expect(await call("access/add", { ...input, activity: "written/12" })).toBe(-70101);
    expect(await call("access/add", { ...input, days: 0 })).toBe(-70101);
    expect(await call("access/add", { ...input, password: "" })).toBe(-70101);
    expect(await call("access/list")).toEqual([
      { id, title: "Atelier", activity: "AI/chess", expiration: ctx.time + 3 * DAY },
    ]);
    ctx.time += 10;
    expect(await call("access/extend", { id, days: 1 })).toBe(ctx.time + DAY);
    expect(await call("access/extend", { id: "0".repeat(32), days: 1 })).toBe(-70402);
    expect(await call("access/delete", { id })).toBe(0);
    expect(await call("access/delete", { id })).toBe(-70302);
    expect(await call("access/list")).toEqual([]);
  });

  it("should check and open an access with its password, until it expires", async () => {
    const { ctx, call } = makeTestContext();
    const id = await call("access/add", {
      title: "Demo",
      activity: "security/cypher/vigenere",
      password: "secret",
      days: 1,
    });
    const expiration = ctx.time + DAY;
    expect(await call("access/check", { id })).toBe(expiration);
    expect(await call("access/check", { id: "nope" })).toBe(-70501);
    expect(await call("access/open", { id, password: "wrong" })).toBe(-70604);
    expect(await call("access/open", { id, password: "secret" })).toEqual({
      activity: "security/cypher/vigenere",
      expiration,
    });
    expect(await call("access/password", { id, password: "" })).toBe(-70701);
    expect(await call("access/password", { id: "0".repeat(32), password: "new" })).toBe(-70702);
    expect(await call("access/password", { id, password: "new" })).toBe(0);
    expect(await call("access/open", { id, password: "secret" })).toBe(-70604);
    expect(await call("access/open", { id, password: "new" })).toEqual({
      activity: "security/cypher/vigenere",
      expiration,
    });
    ctx.time = expiration;
    expect(await call("access/check", { id })).toBe(-70503);
    expect(await call("access/open", { id, password: "new" })).toBe(-70603);
  });
});
