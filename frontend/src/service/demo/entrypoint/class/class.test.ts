import { makeTestContext } from "../../testing";

describe("demo/class", () => {
  it("should add, list, update and delete class rooms", async () => {
    const { call } = makeTestContext();
    const id = await call("class/add", { code: "B", name: "beta", description: "" });
    expect(id).toBe(1);
    expect(await call("class/add", { code: "A", name: "Alpha", maxStudents: 12 })).toBe(2);
    expect(await call("class/add", { code: "a", name: "Other" })).toBe(-20102);
    expect(await call("class/add", { code: " ", name: "Other" })).toBe(-20101);
    expect(await call("class/list")).toEqual([
      { id: 2, code: "A", name: "Alpha", description: "", maxStudents: 12, activity: null },
      { id: 1, code: "B", name: "beta", description: "", maxStudents: 24, activity: null },
    ]);
    expect(await call("class/update", { id: 1, code: "A" })).toBe(-20304);
    expect(await call("class/update", { id: 9, name: "X" })).toBe(-20302);
    expect(await call("class/update", { id: 1, name: " Gamma ", maxStudents: 5 })).toBe(0);
    expect(await call("class/delete", { id: 2 })).toBe(0);
    expect(await call("class/delete", { id: 2 })).toBe(-20402);
    expect(await call("class/list")).toEqual([
      { id: 1, code: "B", name: "Gamma", description: "", maxStudents: 5, activity: null },
    ]);
  });

  it("should start, refresh, expire and stop the screen sharing", async () => {
    const { call } = makeTestContext();
    await call("class/add", { code: "A", name: "Alpha" });
    const room = "abcdefghijklmnop";
    const now = vi.spyOn(Date, "now").mockReturnValue(1_000_000_000);
    try {
      expect(await call("class/screen-get", { classroomCode: "A" })).toBeNull();
      expect(await call("class/screen-set", { classroomCode: "A", screen: "short" })).toBe(-20501);
      expect(await call("class/screen-set", { classroomCode: "Z", screen: room })).toBe(-20502);
      expect(await call("class/screen-set", { classroomCode: "A", screen: room })).toBe(0);
      expect(await call("class/screen-get", { classroomCode: "a" })).toBe(room);
      expect(await call("class/screen-get", { classroomCode: "Z" })).toBe(-20602);
      // Without heartbeat for more than 60 seconds, the sharing is over.
      now.mockReturnValue(1_000_061_000);
      expect(await call("class/screen-get", { classroomCode: "A" })).toBeNull();
      expect(await call("class/screen-set", { classroomCode: "A", screen: room })).toBe(0);
      expect(await call("class/screen-get", { classroomCode: "A" })).toBe(room);
      expect(await call("class/screen-set", { classroomCode: "A", screen: null })).toBe(0);
      expect(await call("class/screen-get", { classroomCode: "A" })).toBeNull();
    } finally {
      now.mockRestore();
    }
  });

  it("should delete by cascade the rows referencing a class room", async () => {
    const { ctx, call } = makeTestContext();
    const classroom = Number(await call("class/add", { code: "A", name: "Alpha" }));
    const { folderId } = (await call("file/folder-create", { parent: null, name: "Docs" })) as {
      folderId: number;
    };
    expect(await call("file/folder-assign", { folderId, classrooms: [classroom] })).toBe(0);
    expect(await call("file/notes-set", { classroomCode: "A", content: "# Notes" })).toBe(0);
    await ctx.db.put("seat", { classroom, computer: "c1", nickname: "Bob", time: 0 });
    const version = await call("file/version");
    await call("class/delete", { id: classroom });
    expect(await ctx.db.all("seat")).toEqual([]);
    expect(await ctx.db.all("notes")).toEqual([]);
    expect(await ctx.db.all("folder_assignment")).toEqual([]);
    // The folders are kept, but the pages showing them must be refreshed.
    expect(await ctx.db.all("folder")).toHaveLength(1);
    expect(await call("file/version")).toBe(Number(version) + 1);
  });
});
