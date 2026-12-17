import { makeTestContext } from "../../testing";

const EMPTY = { folders: [], presentations: [] };

/** Folders 1 > 2 > 3, and presentation 1 (with one slide) in folder 2. */
async function makeTree() {
  const test = makeTestContext();
  const { ctx, call } = test;
  await call("presentation/folder-add", { parent: null, name: "A" });
  await call("presentation/folder-add", { parent: 1, name: "B" });
  await call("presentation/folder-add", { parent: 2, name: "C" });
  await call("presentation/add", { folder: 2, name: " TCP/IP " });
  await ctx.db.insert("presentation_slide", {
    presentation: 1,
    position: 0,
    markdown: "# Hello",
    activity: null,
  });
  return test;
}

/** Create a class room whose current activity is `activity`. @returns Its ID. */
function addClass({ ctx }: ReturnType<typeof makeTestContext>, code: string, activity: string) {
  return ctx.db.insert("class", {
    user: ctx.user.id,
    code,
    name: code,
    description: "",
    activity,
    max_students: 24,
  });
}

describe("demo/presentation", () => {
  it("should create folders and presentations", async () => {
    const { call } = await makeTree();
    expect(await call("presentation/tree")).toEqual({
      folders: [
        { id: 1, parent: null, name: "A" },
        { id: 2, parent: 1, name: "B" },
        { id: 3, parent: 2, name: "C" },
      ],
      presentations: [{ id: 1, folder: 2, name: "TCP/IP", slideCount: 1 }],
    });
    expect(await call("presentation/add", { name: "X" })).toBe(-80201);
    expect(await call("presentation/add", { folder: null, name: " " })).toBe(-80201);
    expect(await call("presentation/add", { folder: 99, name: "X" })).toBe(-80202);
    expect(await call("presentation/folder-add", { parent: 99, name: "X" })).toBe(-80502);
  });

  it("should rename and move", async () => {
    const { call } = await makeTree();
    expect(await call("presentation/update", { presentationId: 1, name: "New" })).toBe(0);
    expect(await call("presentation/tree")).toMatchObject({
      presentations: [{ folder: 2, name: "New" }],
    });
    expect(await call("presentation/update", { presentationId: 1, folder: null })).toBe(0);
    expect(await call("presentation/tree")).toMatchObject({
      presentations: [{ folder: null, name: "New" }],
    });
    expect(await call("presentation/folder-update", { folderId: 1, parent: 3 })).toBe(-80604);
    expect(await call("presentation/folder-update", { folderId: 1, parent: 1 })).toBe(-80604);
    expect(await call("presentation/folder-update", { folderId: 3, parent: null })).toBe(0);
  });

  it("should not touch the items of another teacher", async () => {
    const { ctx, call } = await makeTree();
    ctx.user = { ...ctx.user, id: ctx.user.id + 1 };
    expect(await call("presentation/tree")).toEqual(EMPTY);
    expect(await call("presentation/delete", { presentationId: 1 })).toBe(-80403);
    expect(await call("presentation/folder-update", { folderId: 1 })).toBe(-80603);
    expect(await call("presentation/folder-delete", { folderId: 1, keepContent: true })).toBe(
      -80703,
    );
  });

  it("should clear the current activity when a presentation is deleted", async () => {
    const test = await makeTree();
    const { ctx, call } = test;
    const current = await addClass(test, "A", "presentation/1/3");
    const other = await addClass(test, "B", "presentation/11/3");
    expect(await call("presentation/delete", { presentationId: 1 })).toBe(0);
    expect((await ctx.db.get("class", current))?.activity).toBeNull();
    expect((await ctx.db.get("class", other))?.activity).toBe("presentation/11/3");
    expect(await ctx.db.all("presentation_slide")).toEqual([]);
    expect(await call("presentation/delete", { presentationId: 1 })).toBe(-80402);
  });

  it("should delete a folder and move its content to the parent", async () => {
    const { call } = await makeTree();
    expect(await call("presentation/folder-delete", { folderId: 2 })).toBe(-80701);
    expect(await call("presentation/folder-delete", { folderId: 2, keepContent: true })).toBe(0);
    expect(await call("presentation/tree")).toEqual({
      folders: [
        { id: 1, parent: null, name: "A" },
        { id: 3, parent: 1, name: "C" },
      ],
      presentations: [{ id: 1, folder: 1, name: "TCP/IP", slideCount: 1 }],
    });
  });

  it("should delete a folder with all its content", async () => {
    const test = await makeTree();
    const { ctx, call } = test;
    const current = await addClass(test, "A", "presentation/1/1");
    expect(await call("presentation/folder-delete", { folderId: 1, keepContent: false })).toBe(0);
    expect(await call("presentation/tree")).toEqual(EMPTY);
    expect(await ctx.db.all("presentation_slide")).toEqual([]);
    expect((await ctx.db.get("class", current))?.activity).toBeNull();
  });

  it("should save the slides, and detect simultaneous editions", async () => {
    const { call } = await makeTree();
    const slides = [
      { markdown: "# A", activity: null },
      { markdown: null, activity: "AI/RAG" },
      { markdown: null, activity: "" },
    ];
    const save = (revision: number, value: unknown) =>
      call("presentation/slides-set", { presentationId: 1, revision, slides: value });
    expect(await call("presentation/slides", { presentationId: 1 })).toEqual({
      name: "TCP/IP",
      revision: 0,
      slides: [{ markdown: "# Hello", activity: null }],
    });
    expect(await save(0, slides)).toEqual({ revision: 1 });
    // The answer to the first request may have been lost: it is not a conflict.
    expect(await save(0, slides)).toEqual({ revision: 1 });
    expect(await save(0, [])).toBe(-80904);
    expect(await call("presentation/slides", { presentationId: 1 })).toMatchObject({ slides });
    expect(await save(1, [{ markdown: null, activity: null }])).toBe(-80901);
    expect(await save(1, [{ markdown: "a", activity: "b" }])).toBe(-80901);
    expect(await save(1, [{ markdown: null, activity: "../x" }])).toBe(-80901);
  });

  it("should delete an image 24 hours after its last reference", async () => {
    const { call, ctx } = await makeTree();
    const data = btoa("\x89PNG\r\n\x1a\n");
    const save = (revision: number, markdown: string) =>
      call("presentation/slides-set", {
        presentationId: 1,
        revision,
        slides: [{ markdown, activity: null }],
      });
    const count = async () => {
      await call("presentation/tree");
      return (await ctx.db.all("presentation_image")).length;
    };
    expect(await call("presentation/image-add", { presentationId: 1, data })).toEqual({
      imageId: 1,
    });
    expect(await call("presentation/image-add", { presentationId: 1, data: btoa("<svg/>") })).toBe(
      -81005,
    );
    await save(0, "![](image:1)");
    ctx.time += 100 * 3600;
    expect(await count()).toBe(1);
    await save(1, "");
    ctx.time += 23 * 3600;
    expect(await count()).toBe(1);
    // The reference comes back: the deletion is cancelled.
    await save(2, "@background #fff image:1");
    ctx.time += 100 * 3600;
    expect(await count()).toBe(1);
    await save(3, "image:12");
    ctx.time += 25 * 3600;
    expect(await count()).toBe(0);
  });
});
