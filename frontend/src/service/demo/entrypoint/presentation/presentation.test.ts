import { makeTestContext } from "../../testing";
import presentationImageGet from "./image-get";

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
      { markdown: "# A", activity: null, enabled: true },
      { markdown: null, activity: "AI/RAG", enabled: false },
      { markdown: null, activity: "", enabled: true },
    ];
    const save = (revision: number, value: unknown) =>
      call("presentation/slides-set", { presentationId: 1, revision, slides: value });
    expect(await call("presentation/slides", { presentationId: 1 })).toEqual({
      name: "TCP/IP",
      revision: 0,
      slides: [{ markdown: "# Hello", activity: null, enabled: true, tags: [] }],
      style: {},
    });
    expect(await save(0, slides)).toEqual({ revision: 1 });
    // The answer to the first request may have been lost: it is not a conflict.
    expect(await save(0, slides)).toEqual({ revision: 1 });
    expect(await save(0, [])).toBe(-80904);
    expect(await call("presentation/slides", { presentationId: 1 })).toMatchObject({ slides });
    expect(await save(1, [{ markdown: null, activity: null }])).toBe(-80901);
    expect(await save(1, [{ markdown: "a", activity: "b" }])).toBe(-80901);
    expect(await save(1, [{ markdown: null, activity: "../x" }])).toBe(-80901);
    expect(await save(1, [{ markdown: "a", activity: null, enabled: "no" }])).toBe(-80901);
    // `enabled` is optional: `true` by default.
    expect(await save(1, [{ markdown: "a", activity: null }])).toEqual({ revision: 2 });
    expect(await call("presentation/slides", { presentationId: 1 })).toMatchObject({
      slides: [{ markdown: "a", activity: null, enabled: true, tags: [] }],
    });
  });

  it("should save the tags of the slides", async () => {
    const { call } = await makeTree();
    const save = (revision: number, tags: unknown) =>
      call("presentation/slides-set", {
        presentationId: 1,
        revision,
        slides: [{ markdown: "a", activity: null, tags }],
      });
    expect(await save(0, ["TITLE", "TWO-COLUMNS", "A1", "TITLE"])).toEqual({ revision: 1 });
    // The duplicates are removed.
    expect(await call("presentation/slides", { presentationId: 1 })).toMatchObject({
      slides: [{ markdown: "a", tags: ["TITLE", "TWO-COLUMNS", "A1"] }],
    });
    for (const invalid of ["A", [""], ["a"], ["É"], ["A B"], ["A".repeat(33)], [1]]) {
      expect(await save(1, invalid)).toBe(-80901);
    }
    expect(
      await save(
        1,
        Array.from({ length: 21 }, (_, i) => `T${i}`),
      ),
    ).toBe(-80901);
  });

  it("should save the styles with the slides", async () => {
    const { call } = await makeTree();
    const slides = [{ markdown: "# A", activity: null }];
    const style = { headings: { h1: { fontSize: 3, bold: false } } };
    const save = (revision: number, value?: unknown) =>
      call("presentation/slides-set", {
        presentationId: 1,
        revision,
        slides,
        ...(value === undefined ? {} : { style: value }),
      });
    const load = () => call("presentation/slides", { presentationId: 1 });
    expect(await save(0, style)).toEqual({ revision: 1 });
    expect(await save(0, style)).toEqual({ revision: 1 });
    // The same slides, but other styles: it is a conflict.
    expect(await save(0, {})).toBe(-80904);
    expect(await load()).toMatchObject({ slides, style });
    // Without styles, they do not change.
    expect(await save(1)).toEqual({ revision: 2 });
    expect(await load()).toMatchObject({ style });
    expect(await save(2, {})).toEqual({ revision: 3 });
    expect(await load()).toMatchObject({ style: {} });
    for (const invalid of [null, [1], "x", 3]) expect(await save(3, invalid)).toBe(-80901);
  });

  it("should keep the images until they are deleted, if they are not used", async () => {
    const { call, ctx } = await makeTree();
    const data = btoa("\x89PNG\r\n\x1a\n");
    const save = (revision: number, markdown: string) =>
      call("presentation/slides-set", {
        presentationId: 1,
        revision,
        slides: [{ markdown, activity: null }],
      });
    expect(await call("presentation/image-add", { presentationId: 1, data })).toEqual({
      imageId: 1,
    });
    expect(await call("presentation/image-add", { presentationId: 1, data: btoa("<svg/>") })).toBe(
      -81005,
    );
    expect(await call("presentation/image-add", { presentationId: 1, data })).toEqual({
      imageId: 2,
    });
    // Never deleted automatically.
    ctx.time += 1000 * 3600;
    await call("presentation/tree");
    const list = { images: [1, 2].map((id) => ({ id, mime: "image/png", size: 8 })) };
    expect(await call("presentation/image-list", { presentationId: 1 })).toEqual(list);
    expect(await call("presentation/image-list", { presentationId: 9 })).toBe(-81202);

    await save(0, "![](image:12) @background #fff image:1");
    expect(await call("presentation/image-delete", { imageId: 1 })).toBe(-81404);
    expect(await call("presentation/image-delete", { imageId: 2 })).toBe(0);
    expect(await call("presentation/image-delete", { imageId: 2 })).toBe(-81402);
    expect(await call("presentation/image-delete", { imageId: "2" })).toBe(-81401);
    await save(1, "");
    expect(await call("presentation/image-delete", { imageId: 1 })).toBe(0);
    expect(await call("presentation/image-list", { presentationId: 1 })).toEqual({ images: [] });
  });

  it("should replace the content of an image, keeping its ID", async () => {
    const { call, ctx } = await makeTree();
    const png = btoa("\x89PNG\r\n\x1a\n");
    const jpeg = btoa("\xff\xd8\xff\xe0");
    await call("presentation/image-add", { presentationId: 1, data: png });
    await ctx.db.setContent("presentation_image", 1, new Blob(["old"]), "preview");
    expect(await call("presentation/image-update", { imageId: 1, data: jpeg })).toBe(0);
    expect(await ctx.db.get("presentation_image", 1)).toMatchObject({
      mime: "image/jpeg",
      size: 4,
    });
    // The previous preview does not match the new content anymore.
    expect(await ctx.db.getContent("presentation_image", 1, "preview")).toBeUndefined();
    expect(await call("presentation/image-update", { imageId: 1, data: btoa("x") })).toBe(-81305);
    expect(await call("presentation/image-update", { imageId: 7, data: png })).toBe(-81302);
    expect(await call("presentation/image-update", { imageId: 1 })).toBe(-81301);
  });

  it("should delete the images with their presentation", async () => {
    const { call, ctx } = await makeTree();
    await call("presentation/image-add", { presentationId: 1, data: btoa("\x89PNG\r\n\x1a\n") });
    expect(await call("presentation/delete", { presentationId: 1 })).toBe(0);
    expect(await ctx.db.all("presentation_image")).toEqual([]);
    expect(await ctx.db.getContent("presentation_image", 1)).toBeUndefined();
  });

  it("should store the preview of an image, and delete it with the image", async () => {
    const { call, ctx } = await makeTree();
    const data = btoa("\x89PNG\r\n\x1a\n");
    /** Header of a lossless WebP image of `width` x 1 pixels. */
    const webp = (width: number) => {
      const w = width - 1;
      const bytes = [
        ..."RIFF\0\0\0\0WEBPVP8L\0\0\0\0\x2f",
        String.fromCharCode(w & 0xff, (w >> 8) & 0x3f),
        "\0".repeat(16),
      ].join("");
      return btoa(bytes);
    };
    /** Not through `call()`: a `Blob` does not survive its JSON round trip. */
    const get = async (imageId: number, preview?: string) =>
      (await presentationImageGet({ imageId, ...(preview ? { preview } : {}) }, ctx)) as Blob;
    expect(await call("presentation/image-add", { presentationId: 1, data, preview: data })).toBe(
      -81008,
    );
    expect(
      await call("presentation/image-add", { presentationId: 1, data, preview: webp(241) }),
    ).toBe(-81008);
    expect(await call("presentation/image-add", { presentationId: 1, data, preview: "@" })).toBe(
      -81001,
    );
    expect(await call("presentation/image-add", { presentationId: 1, data })).toEqual({
      imageId: 1,
    });
    // Without preview, the image itself is sent.
    expect((await get(1, "1")).type).toBe("image/png");
    expect(await get(1, "yes")).toBe(-81101);
    await ctx.db.delete("presentation_image", 1);
    expect(
      await call("presentation/image-add", { presentationId: 1, data, preview: webp(240) }),
    ).toEqual({ imageId: 2 });
    expect((await get(2, "1")).type).toBe("image/webp");
    expect((await get(2)).type).toBe("image/png");
    expect(await ctx.db.getContent("presentation_image", 2, "preview")).toBeDefined();
    await ctx.db.delete("presentation_image", 2);
    expect(await ctx.db.getContent("presentation_image", 2, "preview")).toBeUndefined();
  });

  it("should give the slides of the presentation broadcast to a class room", async () => {
    const test = await makeTree();
    const { ctx, call } = test;
    await addClass(test, "A", "presentation/1/3");
    await addClass(test, "B", "AI/RAG");
    await addClass(test, "C", "presentation/9/1");
    expect(await call("presentation/broadcast", { classroomCode: "A" })).toEqual({
      presentationId: 1,
      name: "TCP/IP",
      slides: [{ markdown: "# Hello", activity: null, enabled: true, tags: [] }],
      style: {},
    });
    expect(await call("presentation/broadcast", { classroomCode: "" })).toBe(-81501);
    expect(await call("presentation/broadcast", { classroomCode: "Z" })).toBe(-81502);
    expect(await call("presentation/broadcast", { classroomCode: "B" })).toBe(-81503);
    expect(await call("presentation/broadcast", { classroomCode: "C" })).toBe(-81503);
    // A class room of another teacher can't broadcast this presentation.
    ctx.user = { ...ctx.user, id: ctx.user.id + 1 };
    await addClass(test, "D", "presentation/1/1");
    expect(await call("presentation/broadcast", { classroomCode: "D" })).toBe(-81503);
  });

  it("should not broadcast the disabled slides", async () => {
    const test = await makeTree();
    const { call } = test;
    const slides = [
      { markdown: "# A", activity: null, enabled: true },
      { markdown: "# B", activity: null, enabled: false },
      { markdown: null, activity: "AI/RAG", enabled: true },
    ];
    expect(
      await call("presentation/slides-set", { presentationId: 1, revision: 0, slides }),
    ).toEqual({ revision: 1 });
    await addClass(test, "A", "presentation/1/2");
    expect(await call("presentation/broadcast", { classroomCode: "A" })).toMatchObject({
      slides: [slides[0], slides[2]],
    });
  });

  it("should only give the images to the class rooms of the owner", async () => {
    const test = await makeTree();
    const { ctx, call } = test;
    expect(
      await call("presentation/image-add", { presentationId: 1, data: btoa("\x89PNG\r\n\x1a\n") }),
    ).toEqual({ imageId: 1 });
    await addClass(test, "A", "presentation/1/1");
    const owner = ctx.user;
    ctx.user = { ...owner, id: owner.id + 1 };
    await addClass(test, "B", "presentation/1/1");
    const get = (classroomCode: string) => presentationImageGet({ imageId: 1, classroomCode }, ctx);
    expect(await get("A")).toBeInstanceOf(Blob);
    expect(await get("B")).toBe(-81103);
  });

  it("should duplicate a presentation, with or without its slides", async () => {
    const { ctx, call } = await makeTree();
    const data = btoa("\x89PNG\r\n\x1a\n");
    await call("presentation/image-add", { presentationId: 1, data });
    await ctx.db.update("presentation", 1, { style: '{"background":"url(image:1)"}' });
    await ctx.db.update("presentation_slide", 1, { markdown: "![](image:1) image:7", tags: "A B" });
    const duplicate = (name: string, slides: boolean) =>
      call("presentation/duplicate", { presentationId: 1, name, slides });

    expect(await duplicate("TCP/IP", true)).toBe(-81604);
    expect(await duplicate("Copy", "yes" as unknown as boolean)).toBe(-81601);
    expect(await duplicate("Copy", true)).toEqual({ presentationId: 2 });
    expect(await call("presentation/slides", { presentationId: 2 })).toEqual({
      name: "Copy",
      revision: 0,
      slides: [
        { markdown: "![](image:2) image:7", activity: null, enabled: true, tags: ["A", "B"] },
      ],
      style: { background: "url(image:2)" },
    });
    expect(await ctx.db.getContent("presentation_image", 2)).toBeInstanceOf(Blob);

    expect(await duplicate("Empty", false)).toEqual({ presentationId: 3 });
    expect(await call("presentation/slides", { presentationId: 3 })).toMatchObject({
      slides: [],
      style: { background: "url(image:3)" },
    });
    expect(await call("presentation/tree")).toMatchObject({
      presentations: [{ folder: 2 }, { folder: 2, name: "Copy" }, { folder: 2, name: "Empty" }],
    });
    ctx.user = { ...ctx.user, id: ctx.user.id + 1 };
    expect(await duplicate("Other", true)).toBe(-81603);
  });
});
