/**
 * Replica of `backend/database/sql/structure.sql` for the demo mode.
 * The column names are the same as in SQL, so that the demo handlers can be
 * written as a translation of the PHP entrypoints.
 * Tables `role` and `user_role` are useless: the only user is `DEMO_TEACHER`.
 * Table `user` only keeps the column `files_version` (see `UserRow`).
 */

export interface ClassRow {
  id: number;
  user: number;
  code: string;
  name: string;
  description: string;
  activity: string | null;
  max_students: number;
  /**
   * Room of the signaling server where the teacher shares their screen.
   * Optional: the rows created before the screen sharing existed do not have it.
   */
  screen?: string | null;
  /** Unix timestamp (in seconds) of the last heartbeat of the screen sharing. */
  screen_heartbeat?: number | null;
}

export interface ActivityRow {
  id: number;
  code: string;
  classroom: number;
  computer: string;
  nickname: string;
  result: string | null;
}

export interface RoomRow {
  computer: string;
  nickname: string;
  classroom: number;
  /** UNIX timestamp in seconds (DATETIME in SQL). */
  time: number;
}

/**
 * Only the column `files_version` of table `user` (the other columns are useless in demo mode:
 * the only user is `DEMO_TEACHER`). The row of a user is created by `bumpFilesVersion()`
 * the first time its library changes: a missing row means version 0.
 */
export interface UserRow {
  id: number;
  files_version: number;
}

/** A folder of the file library of a teacher. */
export interface FolderRow {
  id: number;
  user: number;
  /** Parent folder, or `null` for a root folder. */
  parent: number | null;
  name: string;
  /** 1 if the students must not see this folder (and its descendants). */
  private: number;
}

/** The content is stored in `contents` under the key `folder_file/{id}`. */
export interface FolderFileRow {
  id: number;
  folder: number;
  name: string;
  size: number;
  mime: string;
}

/** Class rooms in which a folder (and its descendants) is visible. */
export interface FolderAssignmentRow {
  folder: number;
  classroom: number;
}

/**
 * A file of table `folder_file` being uploaded by chunks.
 * The content is stored in `contents` under the key `folder_upload/{id}`.
 */
export interface FolderUploadRow {
  id: number;
  user: number;
  /** Target folder of a new file, or `null` when a file is replaced. */
  folder: number | null;
  /** File to replace, or `null` to add a new file. */
  file: number | null;
  name: string;
  mime: string;
  size: number;
  received: number;
  time: number;
}

/** Markdown notes of the teacher about a class room. */
export interface NotesRow {
  classroom: number;
  content: string;
}

/** Folders of the tree of activities that are expanded in a class room. */
export interface ActivityTreeRow {
  classroom: number;
  /** JSON: string[], the paths of the expanded folders. */
  expanded: string;
}

export interface SeatRow {
  classroom: number;
  computer: string;
  nickname: string;
  /** UNIX timestamp in seconds (DATETIME in SQL). */
  time: number;
}

export interface WrittenRow {
  id: number;
  user: number;
  name: string;
  description: string;
  duration: number;
  expiration: number;
  /** JSON: Array<{ name: string, mimeTypes: string[], maxSize: number }> */
  files: string;
}

export interface WrittenAssignmentRow {
  id: number;
  written: number;
  classroom: number;
  end_time: number | null;
  remaining: number | null;
  extension: number;
  expires_at: number | null;
  position: number;
}

/** The content is stored in `contents` under the key `written_attachment/{id}`. */
export interface WrittenAttachmentRow {
  id: number;
  written: number;
  name: string;
  mime: string;
  ext: string;
  size: number;
  received: number;
  complete: number;
  time: number;
}

/** The content is stored in `contents` under the key `written_upload/{id}`. */
export interface WrittenUploadRow {
  id: number;
  assignment: number;
  computer: string;
  nickname: string;
  slot: string;
  original: string;
  mime: string;
  ext: string;
  size: number;
  received: number;
  complete: number;
  late: number;
  time: number;
}

/**
 * A temporary access to an activity (see `@/service/temporary-access`).
 * The `id` is a random token: it is the only table whose `id` is not auto-incremented
 * (see `TABLES_WITH_TEXT_ID`).
 */
export interface AccessRow {
  id: string;
  user: number;
  title: string;
  /** Code of the activity, e.g. `security/cypher/vigenere`. */
  activity: string;
  /** SHA-256 of the password, in hexadecimal (see `lib/access.ts`). */
  password: string;
  /** UNIX timestamp in seconds. */
  expiration: number;
}

/** A folder of the slides presentations of a teacher. */
export interface PresentationFolderRow {
  id: number;
  user: number;
  /** Parent folder, or `null` for a root folder. */
  parent: number | null;
  name: string;
}

/** A slides presentation of a teacher. */
export interface PresentationRow {
  id: number;
  user: number;
  /** Folder of the presentation, or `null` if it is at the root. */
  folder: number | null;
  name: string;
  /** Undefined (like 0) in the rows created before this column. */
  revision?: number;
  /**
   * Styles of the whole presentation, in JSON, or `null` for the default ones.
   * Undefined (like `null`) in the rows created before this column.
   */
  style?: string | null;
}

/** A slide of a presentation: exactly one of `markdown` and `activity` is not `null`. */
export interface PresentationSlideRow {
  id: number;
  presentation: number;
  position: number;
  markdown: string | null;
  /** Code of an activity, e.g. `AI/RAG` or `written/12`, or "" if it is not chosen yet. */
  activity: string | null;
  /** Missing in the rows saved before this column existed: `true` then. */
  enabled?: boolean;
  /** Tags separated by spaces (see `presentation_slide.tags`). Missing in the older rows: "". */
  tags?: string;
}

/**
 * An image of the slides. The content is stored in `contents` under the key `presentation_image/{id}`,
 * and its preview (if any) under `presentation_image/{id}/preview`.
 */
export interface PresentationImageRow {
  id: number;
  presentation: number;
  mime: string;
  size: number;
}

export interface Tables {
  access: AccessRow;
  class: ClassRow;
  activity: ActivityRow;
  activity_tree: ActivityTreeRow;
  room: RoomRow;
  user: UserRow;
  folder: FolderRow;
  folder_file: FolderFileRow;
  folder_assignment: FolderAssignmentRow;
  folder_upload: FolderUploadRow;
  notes: NotesRow;
  presentation: PresentationRow;
  presentation_folder: PresentationFolderRow;
  presentation_image: PresentationImageRow;
  presentation_slide: PresentationSlideRow;
  seat: SeatRow;
  written: WrittenRow;
  written_assignment: WrittenAssignmentRow;
  written_attachment: WrittenAttachmentRow;
  written_upload: WrittenUploadRow;
}

export type TableName = keyof Tables;

/** Primary key of each table. Tables with `id` are auto-incremented. */
export const PRIMARY_KEYS: { [T in TableName]: Array<keyof Tables[T]> } = {
  access: ["id"],
  class: ["id"],
  activity: ["id"],
  activity_tree: ["classroom"],
  room: ["computer"],
  user: ["id"],
  folder: ["id"],
  folder_file: ["id"],
  folder_assignment: ["folder", "classroom"],
  folder_upload: ["id"],
  notes: ["classroom"],
  presentation: ["id"],
  presentation_folder: ["id"],
  presentation_image: ["id"],
  presentation_slide: ["id"],
  seat: ["classroom", "computer"],
  written: ["id"],
  written_assignment: ["id"],
  written_attachment: ["id"],
  written_upload: ["id"],
};

export const TABLE_NAMES = Object.keys(PRIMARY_KEYS) as TableName[];

/** Tables whose primary key is `id`, but not auto-incremented: the rows are added with `put()`. */
export const TABLES_WITH_TEXT_ID: TableName[] = ["access"];

export interface ForeignKey {
  table: TableName;
  column: string;
  references: TableName;
}

/** All of them are `ON DELETE CASCADE`, referencing the column `id`. */
export const FOREIGN_KEYS: ForeignKey[] = [
  { table: "activity", column: "classroom", references: "class" },
  { table: "activity_tree", column: "classroom", references: "class" },
  { table: "room", column: "classroom", references: "class" },
  // Self-reference: `DemoDatabase.deleteRow()` is recursive, so a whole subtree is deleted.
  { table: "folder", column: "parent", references: "folder" },
  { table: "folder_file", column: "folder", references: "folder" },
  { table: "folder_assignment", column: "folder", references: "folder" },
  { table: "folder_assignment", column: "classroom", references: "class" },
  { table: "folder_upload", column: "folder", references: "folder" },
  { table: "folder_upload", column: "file", references: "folder_file" },
  { table: "notes", column: "classroom", references: "class" },
  { table: "presentation_folder", column: "parent", references: "presentation_folder" },
  { table: "presentation", column: "folder", references: "presentation_folder" },
  { table: "presentation_image", column: "presentation", references: "presentation" },
  { table: "presentation_slide", column: "presentation", references: "presentation" },
  { table: "seat", column: "classroom", references: "class" },
  { table: "written_assignment", column: "written", references: "written" },
  { table: "written_assignment", column: "classroom", references: "class" },
  { table: "written_attachment", column: "written", references: "written" },
  { table: "written_upload", column: "assignment", references: "written_assignment" },
];

/**
 * Tables whose rows have a content (a `Blob`), stored under the key `{table}/{id}`.
 * The content is deleted with the row.
 */
export const TABLES_WITH_CONTENT: TableName[] = [
  "folder_file",
  "folder_upload",
  "presentation_image",
  "written_attachment",
  "written_upload",
];

/**
 * Extra contents of the rows of some tables, stored under the key `{table}/{id}/{variant}`
 * (the preview of an image for instance). They are deleted with the row.
 */
export const CONTENT_VARIANTS: Partial<Record<TableName, string[]>> = {
  presentation_image: ["preview"],
};

/**
 * @param variant Name of an extra content (see `CONTENT_VARIANTS`), or `undefined`
 * for the main one.
 */
export function getContentKey(table: TableName, id: number, variant?: string): string {
  return variant ? `${table}/${id}/${variant}` : `${table}/${id}`;
}
