import { DEMO_TEACHER } from "../../teacher";
import { makeTestContext } from "../../testing";
import { getDemoUrl } from "../../urls";
import get from "./get";

type Call = (entrypoint: string, input?: unknown) => Promise<unknown>;

/**
 * Upload `text` by chunks of 2 characters, as the frontend does.
 * @param target `{ folderId }` to add a file, or `{ fileId }` to replace one.
 * @returns The result of `file/upload-complete`, or the error of `file/upload-init`.
 */
async function upload(
  call: Call,
  target: { folderId: number } | { fileId: number },
  name: string,
  text: string,
  mime = "text/plain",
): Promise<unknown> {
  const init = await call("file/upload-init", { ...target, name, size: text.length, mime });
  if (typeof init === "number") return init;

  const { uploadId } = init as { uploadId: number };
  for (let offset = 0; offset < text.length; offset += 2) {
    const data = btoa(text.slice(offset, offset + 2));
    expect(await call("file/upload-chunk", { uploadId, offset, data })).toEqual({
      received: Math.min(text.length, offset + 2),
    });
  }
  return call("file/upload-complete", { uploadId });
}

/**
 * Create a folder with `file/folder-create`.
 * @returns Its ID, or the error code.
 */
async function mkdir(call: Call, parent: number | null, name: string): Promise<number> {
  const result = await call("file/folder-create", { parent, name });
  return typeof result === "number" ? result : (result as { folderId: number }).folderId;
}

async function setup() {
  const test = makeTestContext();
  await test.call("class/add", { code: "A", name: "Alpha" });
  await test.call("class/add", { code: "B", name: "Beta" });
  return test;
}

describe("demo/file", () => {
  it("should create, rename, move and protect folders", async () => {
    const { ctx, call } = await setup();
    expect(await call("file/version")).toBe(0);
    expect(await mkdir(call, null, "Maths")).toBe(1);
    expect(await call("file/version")).toBe(1);
    expect(await mkdir(call, null, " maths ")).toBe(-51204);
    expect(await call("file/folder-create", { name: "X" })).toBe(-51201);
    expect(await mkdir(call, null, "a/..")).toBe(-51201);
    expect(await mkdir(call, 9, "X")).toBe(-51202);
    expect(await mkdir(call, 1, "Algebra")).toBe(2);
    expect(await mkdir(call, 1, "Geometry")).toBe(3);
    expect(await mkdir(call, 2, "Sub")).toBe(4);
    // A sub-folder can have the name of a root folder.
    expect(await mkdir(call, 2, "Maths")).toBe(5);
    expect(await call("file/version")).toBe(5);

    // Names are unique among the files AND the folders of a folder.
    expect(await upload(call, { folderId: 1 }, "Readme.txt", "hello")).toEqual({ fileId: 1 });
    expect(await mkdir(call, 1, "README.TXT")).toBe(-51204);
    expect(await upload(call, { folderId: 1 }, "algebra", "x")).toBe(-50805);
    expect(await call("file/version")).toBe(6);

    // Cycles.
    expect(await call("file/folder-update", { folderId: 2, parent: 4 })).toBe(-51305);
    expect(await call("file/folder-update", { folderId: 2, parent: 2 })).toBe(-51305);
    expect(await call("file/folder-update", { folderId: 1, parent: 5 })).toBe(-51305);
    // Name clashes.
    expect(await call("file/folder-update", { folderId: 3, name: "ALGEBRA" })).toBe(-51304);
    expect(await call("file/folder-update", { folderId: 3, name: "readme.txt" })).toBe(-51304);
    expect(await call("file/folder-update", { folderId: 5, parent: null })).toBe(-51304);
    // Invalid inputs.
    expect(await call("file/folder-update", { folderId: 9, name: "X" })).toBe(-51302);
    expect(await call("file/folder-update", { folderId: 4, parent: 9 })).toBe(-51302);
    expect(await call("file/folder-update", { folderId: "4" })).toBe(-51301);
    expect(await call("file/folder-update", { folderId: 4, private: "yes" })).toBe(-51301);
    expect(await call("file/folder-update", { folderId: 4, name: "" })).toBe(-51301);
    expect(await call("file/version")).toBe(6);

    expect(await call("file/folder-update", { folderId: 4, parent: null })).toBe(0);
    expect(await call("file/folder-update", { folderId: 4, name: "MATHS" })).toBe(-51304);
    expect(await call("file/folder-update", { folderId: 3, name: "Geo", private: true })).toBe(0);
    // Renaming a folder with a different case of its own name is allowed.
    expect(await call("file/folder-update", { folderId: 2, name: "ALGEBRA" })).toBe(0);
    expect(await call("file/version")).toBe(9);

    // Files.
    expect(await call("file/update", { fileId: 1, name: "Geo" })).toBe(-51604);
    expect(await call("file/update", { fileId: 1, folder: 9 })).toBe(-51602);
    expect(await call("file/update", { fileId: 9, name: "x" })).toBe(-51602);
    expect(await call("file/update", { fileId: 1, name: "" })).toBe(-51601);
    expect(await call("file/update", { fileId: 1, folder: 3, name: "intro.txt" })).toBe(0);
    expect(await call("file/version")).toBe(10);

    expect(await call("file/tree")).toEqual({
      folders: [
        { id: 1, parent: null, name: "Maths", private: false, classrooms: [] },
        { id: 2, parent: 1, name: "ALGEBRA", private: false, classrooms: [] },
        { id: 3, parent: 1, name: "Geo", private: true, classrooms: [] },
        { id: 4, parent: null, name: "Sub", private: false, classrooms: [] },
        { id: 5, parent: 2, name: "Maths", private: false, classrooms: [] },
      ],
      files: [{ id: 1, folder: 3, name: "intro.txt", size: 5, mime: "text/plain" }],
    });
    expect(getDemoUrl("api/file/get?fileId=1")).toMatch(/^blob:/);

    // The library of another teacher.
    const other = await ctx.db.insert("folder", { user: 2, parent: null, name: "X", private: 0 });
    expect(await mkdir(call, other, "Y")).toBe(-51203);
    expect(await call("file/folder-update", { folderId: other, name: "Z" })).toBe(-51303);
    expect(await call("file/folder-update", { folderId: 4, parent: other })).toBe(-51303);
    expect(await call("file/folder-delete", { folderId: other })).toBe(-51403);
    expect(await call("file/folder-assign", { folderId: other, classrooms: [] })).toBe(-51503);
    expect(await call("file/update", { fileId: 1, folder: other })).toBe(-51603);
    expect(await upload(call, { folderId: other }, "a.txt", "x")).toBe(-50804);
    expect((await call("file/tree")) as { folders: unknown[] }).toHaveProperty("folders.length", 5);
  });

  it("should show the folders assigned to a class room, once, under the highest one", async () => {
    const { ctx, call } = await setup();
    const R = await mkdir(call, null, "R");
    const S = await mkdir(call, R, "S");
    const T = await mkdir(call, S, "T");
    const P = await mkdir(call, R, "P");
    const Q = await mkdir(call, P, "Q");
    const other = await mkdir(call, null, "Other");
    expect(await call("file/folder-update", { folderId: P, private: true })).toBe(0);
    const inT = (await upload(call, { folderId: T }, "t.txt", "t")) as { fileId: number };
    const inQ = (await upload(call, { folderId: Q }, "q.txt", "q")) as { fileId: number };
    await upload(call, { folderId: other }, "o.txt", "o");

    // `S` is assigned to two class rooms, and is also inside `R` (assigned to A).
    expect(await call("file/folder-assign", { folderId: S, classrooms: [1, 2, 2] })).toBe(0);
    expect(await call("file/folder-assign", { folderId: R, classrooms: [1] })).toBe(0);
    expect(await call("file/folder-assign", { folderId: T, classrooms: [2] })).toBe(0);
    expect(await call("file/folder-assign", { folderId: T, classrooms: [9] })).toBe(-51502);
    expect(await call("file/folder-assign", { folderId: 99, classrooms: [] })).toBe(-51502);
    expect(await call("file/folder-assign", { folderId: T, classrooms: ["1"] })).toBe(-51501);
    expect(await call("file/folder-assign", { folderId: T })).toBe(-51501);
    const tree = (await call("file/tree")) as { folders: Array<{ classrooms: number[] }> };
    expect(tree.folders.map((folder) => folder.classrooms)).toEqual([[1], [1, 2], [2], [], [], []]);

    expect(await call("file/classroom-tree", { classroomCode: "a" })).toEqual({
      folders: [
        { id: R, parent: null, name: "R", private: false },
        { id: S, parent: R, name: "S", private: false },
        { id: T, parent: S, name: "T", private: false },
        { id: P, parent: R, name: "P", private: true },
        // Private because its parent is.
        { id: Q, parent: P, name: "Q", private: true },
      ],
      files: [
        { id: inT.fileId, folder: T, name: "t.txt", size: 1, mime: "text/plain" },
        { id: inQ.fileId, folder: Q, name: "q.txt", size: 1, mime: "text/plain" },
      ],
    });
    expect(await call("file/classroom-tree", { classroomCode: "B" })).toEqual({
      folders: [
        { id: S, parent: null, name: "S", private: false },
        { id: T, parent: S, name: "T", private: false },
      ],
      files: [{ id: inT.fileId, folder: T, name: "t.txt", size: 1, mime: "text/plain" }],
    });
    expect(await call("file/classroom-tree", { classroomCode: "Z" })).toBe(-51702);
    expect(await call("file/classroom-tree", { classroomCode: "" })).toBe(-51701);
    expect(await call("file/classroom-tree", { classroomCode: "A", computer: 1 })).toBe(-51701);

    // As a student (not the owner of the class room).
    ctx.user = { ...DEMO_TEACHER, id: 99 };
    expect(await call("file/classroom-tree", { classroomCode: "A", computer: "c1" })).toBe(-51703);
    expect(await call("file/version", { classroomCode: "A" })).toBe(-51803);
    await ctx.db.put("seat", { classroom: 1, computer: "c1", nickname: "Bob", time: 0 });
    const student = (await call("file/classroom-tree", { classroomCode: "A", computer: "c1" })) as {
      folders: Array<{ id: number }>;
      files: Array<{ id: number }>;
    };
    expect(student.folders.map((folder) => folder.id)).toEqual([R, S, T]);
    expect(student.files.map((file) => file.id)).toEqual([inT.fileId]);
    const version = await call("file/version", { classroomCode: "A", computer: "c1" });
    expect(version).toBeGreaterThan(0);
    const blob = (await get(
      { fileId: String(inT.fileId), classroomCode: "A", computer: "c1" },
      ctx,
    )) as Blob;
    expect(await blob.text()).toBe("t");
    expect(await get({ fileId: inQ.fileId, classroomCode: "A", computer: "c1" }, ctx)).toBe(-50503);
    expect(await get({ fileId: inT.fileId, classroomCode: "B", computer: "c1" }, ctx)).toBe(-50503);
    expect(await get({ fileId: inT.fileId }, ctx)).toBe(-50503);
    ctx.user = DEMO_TEACHER;

    // Removing the assignments.
    expect(await call("file/folder-assign", { folderId: R, classrooms: [] })).toBe(0);
    expect(await call("file/version", { classroomCode: "A" })).toBe(Number(version) + 1);
    const tree2 = (await call("file/classroom-tree", { classroomCode: "A" })) as {
      folders: Array<{ id: number; parent: number | null }>;
    };
    expect(tree2.folders).toEqual([
      { id: S, parent: null, name: "S", private: false },
      { id: T, parent: S, name: "T", private: false },
    ]);
  });

  it("should replace, get and delete files", async () => {
    const { ctx, call } = await setup();
    const D = await mkdir(call, null, "D");
    expect(await upload(call, { folderId: D }, "dir/b.txt", "hello")).toEqual({ fileId: 1 });
    expect(await upload(call, { folderId: D }, "a.pdf", "x", "application/pdf")).toEqual({
      fileId: 2,
    });
    expect(await upload(call, { folderId: D }, "B.TXT", "x")).toBe(-50805);
    expect(await upload(call, { folderId: 9 }, "c.txt", "x")).toBe(-50802);
    expect(await call("file/upload-init", { folderId: D, name: "c.txt", mime: "text/plain" })).toBe(
      -50801,
    );
    expect(await call("file/upload-init", { folderId: D, fileId: 1, name: "c.txt", size: 1 })).toBe(
      -50801,
    );
    expect(getDemoUrl("api/file/get?fileId=1")).toMatch(/^blob:/);

    expect(await upload(call, { fileId: 1 }, "a.pdf", "x")).toBe(-50805);
    expect(await upload(call, { fileId: 1 }, "c.txt", "x", "image/png")).toBe(-50807);
    expect(await upload(call, { fileId: 9 }, "c.txt", "x")).toBe(-50803);
    // Replacing a file by itself (same name with another case) is allowed.
    expect(await upload(call, { fileId: 1 }, "B.txt", "bye")).toEqual({ fileId: 1 });
    expect(((await call("file/tree")) as { files: unknown[] }).files).toEqual([
      { id: 1, folder: D, name: "B.txt", size: 3, mime: "text/plain" },
      { id: 2, folder: D, name: "a.pdf", size: 1, mime: "application/pdf" },
    ]);
    const blob = (await get({ fileId: "1" }, ctx)) as Blob;
    expect(blob.type).toBe("text/plain");
    expect(await blob.text()).toBe("bye");
    expect(await get({ fileId: 9 }, ctx)).toBe(-50502);
    expect(await get({ fileId: "x" }, ctx)).toBe(-50501);

    const version = Number(await call("file/version"));
    expect(await call("file/delete", { fileId: 1 })).toBe(true);
    expect(await call("file/version")).toBe(version + 1);
    expect(await call("file/delete", { fileId: 1 })).toBe(-50302);
    expect(await call("file/delete", { fileId: "1" })).toBe(-50301);
    expect(getDemoUrl("api/file/get?fileId=1")).toBeUndefined();
    expect(await ctx.db.getContent("folder_file", 1)).toBeUndefined();
  });

  it("should delete a folder with all its contents", async () => {
    const { ctx, call } = await setup();
    const R = await mkdir(call, null, "R");
    const S = await mkdir(call, R, "S");
    const T = await mkdir(call, S, "T");
    const kept = await mkdir(call, null, "Kept");
    await upload(call, { folderId: R }, "r.txt", "r");
    await upload(call, { folderId: T }, "t.txt", "t");
    await upload(call, { folderId: kept }, "k.txt", "k");
    expect(await call("file/folder-assign", { folderId: T, classrooms: [1] })).toBe(0);
    // Uploads in progress: a new file in `T`, and a replacement of `r.txt`.
    const newUpload = (await call("file/upload-init", {
      folderId: T,
      name: "new.txt",
      size: 2,
      mime: "text/plain",
    })) as { uploadId: number };
    const replaceUpload = (await call("file/upload-init", {
      fileId: 1,
      name: "r.txt",
      size: 2,
      mime: "text/plain",
    })) as { uploadId: number };
    expect(
      await call("file/upload-chunk", {
        uploadId: newUpload.uploadId,
        offset: 0,
        data: btoa("ab"),
      }),
    ).toEqual({ received: 2 });

    expect(await call("file/folder-delete", { folderId: "R" })).toBe(-51401);
    expect(await call("file/folder-delete", { folderId: 99 })).toBe(-51402);
    expect(await call("file/folder-delete", { folderId: R })).toBe(0);
    expect((await ctx.db.all("folder")).map((row) => row.id)).toEqual([kept]);
    expect((await ctx.db.all("folder_file")).map((row) => row.name)).toEqual(["k.txt"]);
    expect(await ctx.db.all("folder_assignment")).toEqual([]);
    expect(await ctx.db.all("folder_upload")).toEqual([]);
    expect(await ctx.db.getContent("folder_file", 1)).toBeUndefined();
    expect(await ctx.db.getContent("folder_file", 2)).toBeUndefined();
    expect(await ctx.db.getContent("folder_upload", newUpload.uploadId)).toBeUndefined();
    expect(await ctx.db.getContent("folder_upload", replaceUpload.uploadId)).toBeUndefined();
    expect(getDemoUrl("api/file/get?fileId=2")).toBeUndefined();
    expect(getDemoUrl("api/file/get?fileId=3")).toMatch(/^blob:/);
    expect(await call("file/upload-complete", { uploadId: newUpload.uploadId })).toBe(-51002);
  });

  it("should get and set the notes", async () => {
    const { call } = await setup();
    expect(await call("file/notes-get", { classroomCode: "A" })).toBe("");
    expect(await call("file/notes-set", { classroomCode: "A", content: "# Été" })).toBe(0);
    expect(await call("file/notes-set", { classroomCode: "a", content: "# Hiver" })).toBe(0);
    expect(await call("file/notes-get", { classroomCode: "A" })).toBe("# Hiver");
    expect(await call("file/notes-get", { classroomCode: "B" })).toBe("");
    expect(await call("file/notes-set", { classroomCode: "A" })).toBe(-50701);
    expect(await call("file/notes-set", { classroomCode: "Z", content: "" })).toBe(-50702);
    expect(await call("file/notes-get", { classroomCode: "" })).toBe(-50601);
    expect(await call("file/notes-get", { classroomCode: "Z" })).toBe(-50602);
    // The notes are not files of the library.
    expect(await call("file/tree")).toEqual({ folders: [], files: [] });
  });

  it("should check the chunks and forget the abandoned uploads", async () => {
    const { ctx, call } = await setup();
    const D = await mkdir(call, null, "D");
    const init = (await call("file/upload-init", {
      folderId: D,
      name: "big.bin",
      size: 4,
      mime: "",
    })) as { uploadId: number; chunkSize: number };
    expect(init).toEqual({ uploadId: 1, chunkSize: 1024 * 1024 });
    const { uploadId } = init;
    expect(await call("file/upload-chunk", { uploadId, offset: 2, data: btoa("ab") })).toBe(-50903);
    expect(await call("file/upload-chunk", { uploadId, offset: 0, data: btoa("abcde") })).toBe(
      -50903,
    );
    expect(await call("file/upload-chunk", { uploadId, offset: 0, data: "%%" })).toBe(-50901);
    expect(await call("file/upload-chunk", { uploadId: 9, offset: 0, data: btoa("a") })).toBe(
      -50902,
    );
    expect(await call("file/upload-chunk", { uploadId, offset: 0, data: btoa("ab") })).toEqual({
      received: 2,
    });
    expect(await call("file/upload-complete", { uploadId })).toBe(-51003);
    expect(await call("file/upload-init", { folderId: D, name: "x", size: 1e9 })).toBe(-50808);

    // Abandoned for more than an hour: deleted by the next `file/upload-init`.
    ctx.time += 3601;
    expect(await upload(call, { folderId: D }, "empty.txt", "")).toEqual({ fileId: 1 });
    expect(await call("file/upload-chunk", { uploadId, offset: 2, data: btoa("cd") })).toBe(-50902);
    expect(await ctx.db.getContent("folder_upload", uploadId)).toBeUndefined();
    expect(((await call("file/tree")) as { files: unknown[] }).files).toEqual([
      { id: 1, folder: D, name: "empty.txt", size: 0, mime: "text/plain" },
    ]);
  });
});
