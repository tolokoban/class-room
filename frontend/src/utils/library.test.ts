import {
  canMoveInto,
  collectFolderFiles,
  compareNames,
  countFolderContent,
  ensureSelection,
  getCodeLanguage,
  getFileKind,
  getFolderLabel,
  getFolderPath,
  getFolderVisibility,
  getMoveTargets,
  indexTree,
  isSameVisibility,
  TreeData,
} from "./library";

const DATA: TreeData = {
  folders: [
    { id: 1, parent: null, name: "Maths", private: false },
    { id: 2, parent: 1, name: "Chap 10", private: false },
    { id: 3, parent: 1, name: "chap 2", private: false },
    { id: 4, parent: 3, name: "Corrigés", private: true },
    // Its parent is not visible: it becomes a root.
    { id: 5, parent: 99, name: "Anglais", private: false },
  ],
  files: [
    { id: 10, folder: 3, name: "b.txt", size: 1, mime: "text/plain" },
    { id: 11, folder: 3, name: "A.pdf", size: 1, mime: "application/pdf" },
    { id: 12, folder: 4, name: "sol.py", size: 1, mime: "text/x-python" },
  ],
};

describe("utils/library", () => {
  it("should tell where an item can be moved", () => {
    const index = indexTree(DATA);
    // A folder: not into its parent, itself or its descendants.
    expect(canMoveInto(index, { type: "folder", id: 3 }, 1)).toBe(false);
    expect(canMoveInto(index, { type: "folder", id: 3 }, 3)).toBe(false);
    expect(canMoveInto(index, { type: "folder", id: 3 }, 4)).toBe(false);
    expect(canMoveInto(index, { type: "folder", id: 3 }, 2)).toBe(true);
    expect(canMoveInto(index, { type: "folder", id: 3 }, null)).toBe(true);
    expect(canMoveInto(index, { type: "folder", id: 1 }, null)).toBe(false);
    // A file.
    expect(canMoveInto(index, { type: "file", id: 10 }, 3)).toBe(false);
    expect(canMoveInto(index, { type: "file", id: 10 }, 4)).toBe(true);
    expect(canMoveInto(index, { type: "file", id: 10 }, null)).toBe(true);
    // Missing item or target.
    expect(canMoveInto(index, { type: "file", id: 404 }, 1)).toBe(false);
    expect(canMoveInto(index, { type: "file", id: 10 }, 404)).toBe(false);
  });

  it("should sort names naturally and case insensitively", () => {
    const names = ["chap 10", "Chap 2", "b", "A"];
    expect(names.sort(compareNames)).toEqual(["A", "b", "Chap 2", "chap 10"]);
  });

  it("should index a tree", () => {
    const index = indexTree(DATA);
    expect(index.subFolders.get(null)?.map((f) => f.id)).toEqual([5, 1]);
    expect(index.subFolders.get(1)?.map((f) => f.name)).toEqual(["chap 2", "Chap 10"]);
    expect(index.folderFiles.get(3)?.map((f) => f.name)).toEqual(["A.pdf", "b.txt"]);
    expect(getFolderPath(index, 4).map((f) => f.id)).toEqual([1, 3, 4]);
  });

  it("should index the files at the root", () => {
    const file = { id: 1, folder: null, name: "Intro", size: 0, mime: "" };
    expect(indexTree({ folders: [], files: [file] }).folderFiles.get(null)).toEqual([file]);
  });

  it("should count the content of a folder at any depth", () => {
    const index = indexTree(DATA);
    expect(countFolderContent(index, 1)).toEqual({ folders: 3, files: 3 });
    expect(countFolderContent(index, 4)).toEqual({ folders: 0, files: 1 });
    expect(countFolderContent(index, 2)).toEqual({ folders: 0, files: 0 });
  });

  it("should collect the files of a folder for a ZIP", () => {
    const index = indexTree(DATA);
    expect(collectFolderFiles(index, 3).map((item) => item.path)).toEqual([
      "chap 2/A.pdf",
      "chap 2/b.txt",
      "chap 2/Corrigés/sol.py",
    ]);
  });

  it("should forget a selection that does not exist anymore", () => {
    const index = indexTree(DATA);
    expect(ensureSelection(index, { type: "file", id: 12 })).toEqual({ type: "file", id: 12 });
    expect(ensureSelection(index, { type: "file", id: 13 })).toBeNull();
    expect(ensureSelection(index, { type: "folder", id: 99 })).toBeNull();
  });

  it("should find the kind of a file", () => {
    expect(getFileKind("README.md", "application/octet-stream")).toBe("markdown");
    expect(getFileKind("main.py", "application/octet-stream")).toBe("code");
    expect(getFileKind("data.csv", "text/csv")).toBe("text");
    expect(getFileKind("notes", "text/plain")).toBe("text");
    expect(getFileKind("slides.PDF", "application/octet-stream")).toBe("pdf");
    expect(getFileKind("logo.svg", "image/svg+xml")).toBe("image");
    expect(getFileKind("movie", "video/mp4")).toBe("video");
    expect(getFileKind("report.docx", "application/octet-stream")).toBe("document");
    expect(getFileKind("binary.exe", "application/octet-stream")).toBe("other");
    expect(getCodeLanguage("App.TSX")).toBe("typescript");
    expect(getCodeLanguage("a.txt")).toBeUndefined();
  });
});

describe("utils/library (teacher)", () => {
  const folders = [
    { id: 1, parent: null, name: "Maths", private: false, classrooms: [3] },
    { id: 2, parent: 1, name: "Chap 1", private: true, classrooms: [1, 2] },
    { id: 3, parent: 2, name: "Sub", private: false, classrooms: [] },
    { id: 4, parent: null, name: "Other", private: false, classrooms: [] },
  ];
  const index = indexTree({ folders, files: [] });

  it("should compute the inherited visibility", () => {
    expect(getFolderVisibility(index, 2, folders[2])).toEqual({
      classrooms: [1, 2, 3],
      private: true,
    });
    expect(getFolderVisibility(index, 4, folders[2])).toEqual({ classrooms: [], private: false });
    expect(getFolderVisibility(index, 1, null)).toEqual({ classrooms: [3], private: false });
    expect(
      isSameVisibility(getFolderVisibility(index, 1, null), getFolderVisibility(index, 4, null)),
    ).toBe(false);
  });

  it("should not allow moving a folder inside itself", () => {
    expect(getMoveTargets(index, 2).map((f) => f.id)).toEqual([1, 4]);
    expect(getFolderLabel(index, 3)).toBe("Maths / Chap 1 / Sub");
  });
});
