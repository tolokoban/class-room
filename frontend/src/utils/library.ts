/**
 * Pure helpers for the file library (see `frontend/PROMPT.md`):
 * indexing of a tree of folders and files, sorting, kinds of files.
 */

/** The minimal description of a folder, for the teacher's and the class room's trees. */
export interface TreeFolder {
  id: number;
  /** `null` for a root folder. */
  parent: number | null;
  name: string;
  /** Private, or inside a private folder (only the teacher sees them). */
  private: boolean;
}

export interface TreeFile {
  id: number;
  /** `null` for a file at the root (impossible in the file library). */
  folder: number | null;
  name: string;
  /** Size in bytes. */
  size: number;
  mime: string;
  /** Force the icon, instead of guessing it from the name and the mime type. */
  kind?: FileKind;
}

export interface TreeData<F extends TreeFolder = TreeFolder> {
  folders: F[];
  files: TreeFile[];
}

/** A tree indexed for a fast navigation. Folders and files are sorted (see `compareNames()`). */
export interface TreeIndex<F extends TreeFolder = TreeFolder> {
  folders: Map<number, F>;
  files: Map<number, TreeFile>;
  /** Sorted sub-folders of each folder (`null` for the roots). */
  subFolders: Map<number | null, F[]>;
  /** Sorted files of each folder (`null` for the root). */
  folderFiles: Map<number | null, TreeFile[]>;
}

/** What is selected in a file explorer. */
export type TreeSelection = { type: "folder"; id: number } | { type: "file"; id: number } | null;

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

/**
 * Alphabetical order, case insensitive, with numbers sorted by value ("Chap 2" < "Chap 10").
 */
export function compareNames(a: string, b: string): number {
  return collator.compare(a, b);
}

/**
 * Index a tree. A folder whose parent is missing (not visible) becomes a root.
 */
export function indexTree<F extends TreeFolder>(data: TreeData<F>): TreeIndex<F> {
  const folders = new Map(data.folders.map((folder) => [folder.id, folder]));
  const files = new Map(data.files.map((file) => [file.id, file]));
  const subFolders = new Map<number | null, F[]>();
  for (const folder of data.folders) {
    const parent = folder.parent !== null && folders.has(folder.parent) ? folder.parent : null;
    subFolders.set(parent, [...(subFolders.get(parent) ?? []), folder]);
  }
  const folderFiles = new Map<number | null, TreeFile[]>();
  for (const file of data.files) {
    folderFiles.set(file.folder, [...(folderFiles.get(file.folder) ?? []), file]);
  }
  for (const list of subFolders.values()) list.sort((a, b) => compareNames(a.name, b.name));
  for (const list of folderFiles.values()) list.sort((a, b) => compareNames(a.name, b.name));
  return { folders, files, subFolders, folderFiles };
}

/**
 * @returns The folder and its ancestors, from the root to the folder itself.
 * It stops on a missing folder, and on a cycle (that should never happen).
 */
export function getFolderPath<F extends TreeFolder>(index: TreeIndex<F>, id: number): F[] {
  const path: F[] = [];
  let current = index.folders.get(id);
  while (current && !path.includes(current)) {
    path.unshift(current);
    current = current.parent === null ? undefined : index.folders.get(current.parent);
  }
  return path;
}

/**
 * @returns Every file of a folder and of its sub-folders, with its path relative
 * to the parent of this folder ("Folder/Sub/file.txt"), for a ZIP archive.
 */
export function collectFolderFiles(
  index: TreeIndex,
  folderId: number,
): Array<{ path: string; file: TreeFile }> {
  const result: Array<{ path: string; file: TreeFile }> = [];
  const visit = (id: number, prefix: string, visited: Set<number>) => {
    const folder = index.folders.get(id);
    if (!folder || visited.has(id)) return;

    visited.add(id);
    const path = `${prefix}${folder.name}/`;
    for (const file of index.folderFiles.get(id) ?? [])
      result.push({ path: path + file.name, file });
    for (const sub of index.subFolders.get(id) ?? []) visit(sub.id, path, visited);
  };
  visit(folderId, "", new Set());
  return result;
}

/**
 * @returns The number of sub-folders and files of a folder, at any depth (without itself).
 */
export function countFolderContent(
  index: TreeIndex,
  folderId: number,
): { folders: number; files: number } {
  const isInside = (id: number | null) =>
    id !== null && getFolderPath(index, id).some((folder) => folder.id === folderId);
  return {
    folders: [...index.folders.keys()].filter((id) => id !== folderId && isInside(id)).length,
    files: [...index.files.values()].filter((file) => isInside(file.folder)).length,
  };
}

/**
 * @returns The selection if it still exists in the tree (after a live update), `null` otherwise.
 */
export function ensureSelection(index: TreeIndex, selection: TreeSelection): TreeSelection {
  if (!selection) return null;
  if (selection.type === "folder") return index.folders.has(selection.id) ? selection : null;
  return index.files.has(selection.id) ? selection : null;
}

/** Maximum size of a text file to preview it. */
export const TEXT_PREVIEW_MAX_SIZE = 16 * 1024 * 1024;

/** Maximum size of a text file to highlight its code, or to render its Markdown. */
export const TEXT_HIGHLIGHT_MAX_SIZE = 512 * 1024;

/** How a file is previewed, and which icon it gets. */
export type FileKind =
  | "markdown"
  | "code"
  | "text"
  | "pdf"
  | "image"
  | "video"
  | "audio"
  | "archive"
  | "document"
  | "spreadsheet"
  | "presentation"
  | "other";

/** Extensions of source code files, with the name of their `highlight.js` language. */
const CODE_LANGUAGES: Record<string, string> = {
  bash: "bash",
  c: "c",
  cc: "cpp",
  cpp: "cpp",
  cs: "csharp",
  css: "css",
  go: "go",
  h: "c",
  hpp: "cpp",
  html: "xml",
  htm: "xml",
  ini: "ini",
  java: "java",
  js: "javascript",
  json: "json",
  jsx: "javascript",
  kt: "kotlin",
  less: "less",
  lua: "lua",
  m: "objectivec",
  mjs: "javascript",
  php: "php",
  pl: "perl",
  py: "python",
  r: "r",
  rb: "ruby",
  rs: "rust",
  scss: "scss",
  sh: "bash",
  sql: "sql",
  svg: "xml",
  swift: "swift",
  toml: "ini",
  ts: "typescript",
  tsx: "typescript",
  vb: "vbnet",
  xml: "xml",
  yaml: "yaml",
  yml: "yaml",
};

const TEXT_EXTENSIONS = new Set(["txt", "csv", "tsv", "log", "text", "conf", "cfg", "env"]);
const MARKDOWN_EXTENSIONS = new Set(["md", "markdown"]);
const ARCHIVE_EXTENSIONS = new Set(["zip", "tgz", "gz", "tar", "7z", "rar", "bz2", "xz"]);
const DOCUMENT_EXTENSIONS = new Set(["doc", "docx", "odt", "rtf"]);
const SPREADSHEET_EXTENSIONS = new Set(["xls", "xlsx", "ods"]);
const PRESENTATION_EXTENSIONS = new Set(["ppt", "pptx", "odp"]);

/**
 * @returns The lowercase extension of a file name, without the dot ("" if there is none).
 */
export function getExtension(name: string): string {
  const dot = name.lastIndexOf(".");
  return dot > 0 ? name.slice(dot + 1).toLowerCase() : "";
}

/**
 * The kind of a file, from its extension first (the mime type given by the browsers
 * is often generic for source code), then from its mime type.
 */
export function getFileKind(name: string, mime: string): FileKind {
  const ext = getExtension(name);
  if (MARKDOWN_EXTENSIONS.has(ext)) return "markdown";
  if (CODE_LANGUAGES[ext]) return ext === "svg" ? "image" : "code";
  if (TEXT_EXTENSIONS.has(ext)) return "text";
  if (ARCHIVE_EXTENSIONS.has(ext)) return "archive";
  if (DOCUMENT_EXTENSIONS.has(ext)) return "document";
  if (SPREADSHEET_EXTENSIONS.has(ext)) return "spreadsheet";
  if (PRESENTATION_EXTENSIONS.has(ext)) return "presentation";
  if (ext === "pdf" || mime === "application/pdf") return "pdf";
  if (mime.startsWith("image/")) return "image";
  if (mime.startsWith("video/")) return "video";
  if (mime.startsWith("audio/")) return "audio";
  if (mime === "text/markdown") return "markdown";
  if (mime.startsWith("text/") || mime === "application/json" || mime === "application/xml") {
    return "text";
  }
  return "other";
}

/** Can the content of this kind of file be displayed (and copied) as a text? */
export function isTextKind(kind: FileKind): boolean {
  return kind === "markdown" || kind === "code" || kind === "text";
}

/**
 * @returns The `highlight.js` language of a source code file, or `undefined`.
 */
export function getCodeLanguage(name: string): string | undefined {
  return CODE_LANGUAGES[getExtension(name)];
}

/**
 * A folder of the teacher's library: `private` is the flag of the folder itself
 * (not inherited), and `classrooms` are the class rooms it is directly assigned to.
 */
export interface AssignableFolder extends TreeFolder {
  classrooms: number[];
}

/** Where a folder is visible: the class rooms (direct or inherited), and if it is private. */
export interface FolderVisibility {
  /** Sorted IDs of the class rooms. */
  classrooms: number[];
  /** The folder or one of its ancestors is private. */
  private: boolean;
}

/**
 * Visibility of a folder placed in `parentId` (its current parent, or a target of a move):
 * the class rooms assigned to it or to one of its ancestors, and if one of them is private.
 * @param folder The folder itself, or `null` for a file (it gets the visibility of `parentId`).
 */
export function getFolderVisibility(
  index: TreeIndex<AssignableFolder>,
  parentId: number | null,
  folder: AssignableFolder | null,
): FolderVisibility {
  const chain = [
    ...(parentId === null ? [] : getFolderPath(index, parentId)),
    ...(folder ? [folder] : []),
  ];
  const classrooms = new Set(chain.flatMap((item) => item.classrooms));
  return {
    classrooms: [...classrooms].sort((a, b) => a - b),
    private: chain.some((item) => item.private),
  };
}

/** Do two visibilities differ (for students)? */
export function isSameVisibility(a: FolderVisibility, b: FolderVisibility): boolean {
  return a.private === b.private && a.classrooms.join(",") === b.classrooms.join(",");
}

/**
 * @returns The folders where `folderId` can be moved: all of them, except itself and its descendants.
 */
export function getMoveTargets<F extends TreeFolder>(
  index: TreeIndex<F>,
  folderId: number | null,
): F[] {
  return [...index.folders.values()]
    .filter(
      (folder) =>
        folderId === null || !getFolderPath(index, folder.id).some((item) => item.id === folderId),
    )
    .sort((a, b) => compareNames(getFolderLabel(index, a.id), getFolderLabel(index, b.id)));
}

/**
 * @returns `true` if `item` can be moved into `target` (`null` for the root): it is not
 * already there, and a folder can't go inside itself or one of its descendants.
 */
export function canMoveInto(
  index: TreeIndex,
  item: NonNullable<TreeSelection>,
  target: number | null,
): boolean {
  if (target !== null && !index.folders.has(target)) return false;
  if (item.type === "file") {
    const file = index.files.get(item.id);
    return file !== undefined && file.folder !== target;
  }
  const folder = index.folders.get(item.id);
  if (!folder || folder.parent === target) return false;
  return target === null || !getFolderPath(index, target).some(({ id }) => id === item.id);
}

/**
 * @returns The full path of a folder, like "Maths / Chap 1".
 */
export function getFolderLabel(index: TreeIndex, folderId: number): string {
  return getFolderPath(index, folderId)
    .map((folder) => folder.name)
    .join(" / ");
}
