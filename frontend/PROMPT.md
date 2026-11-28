# Feature: teacher's file library

The teacher owns a hierarchy of folders and files, and decides in which classrooms each folder is visible.
Students see the visible files of their classroom in read-only mode.

This feature makes obsolete the section "Ressources pédagogiques" of `#/teacher/[classroom]/home`:
remove it. The table `classroom_files` is removed by the upgrade step (see below).

## Ownership and visibility

- The files and folders belong to the teacher, not to a classroom. There is one hierarchy per teacher,
  shared between all their classrooms.
- At the root, there can only be folders. Every file has a parent folder.
- Names are unique inside a folder (files and sub-folders), including at the root. Beware: a SQL `UNIQUE`
  constraint on a nullable `parent` column does not prevent duplicates at the root, so the PHP code must check it.
- The teacher can assign any folder to many classrooms. If a folder is assigned to a classroom,
  all its descendants are too.
- Deleting a classroom only removes its assignments: the files and folders are kept.
- The teacher can mark a folder as "private". If a folder is private, every descendant is private too,
  even if it is assigned to a classroom by itself.
  - Students never see private folders, regardless of the classrooms they are assigned to.
  - The teacher sees them (flagged as private) in the student view of a classroom they are assigned to.
    This allows the teacher to have private files that are only shown in one classroom.
- Each folder and file appears only once in the tree of a classroom: under the highest folder that is visible
  in this classroom. The roots of the classroom tree are the highest assigned folders.
- Only folders can be private or assigned: files inherit from their folder.

## Teacher: `#/teacher/files`

A page where the teacher manages the whole hierarchy and sees everything:

- Create, rename, move and delete folders. Mark/unmark a folder as private.
- Upload, replace (keeping the file ID), rename, move and delete files.
- Assign a folder to classrooms.
- Moving a folder (or a file) changes who can see it. This must be clear in the UI:
  - each folder shows badges with the classrooms it is visible in (directly assigned or inherited),
    and a "private" badge (direct or inherited);
  - when a move changes the visibility, the teacher is warned before the move is done.
- Deleting a folder that is not empty, or that is assigned to classrooms, needs a confirmation (`useConfirm()`).

The files are uploaded by chunks, with a progress bar and an ETA (reuse the existing
`file/upload-init`, `file/upload-chunk` and `file/upload-complete`, with a target folder instead of a classroom).

No quota for now, but we will need one in the future: keep the code ready for it
(for instance, a single place where the size of an upload is accepted or refused).

## Student view: `#/student/[classroom]/files`

When a user is in `#/student/[classroom]`, they see a floating button with a "book" icon next to the floating
button to select the language. It leads to the route `#/student/[classroom]/files`.

- A student sees the folders and files assigned to the current classroom that are not private.
- A teacher (owner of the classroom) using this route sees the same thing, plus the private folders,
  marked as such.

Layout:

- On large screens, the page is split in two columns:
  - left: the hierarchy of files and folders, displayed like a file explorer, with yellow icons for the folders
    and type icons depending on the file extensions;
  - right: the preview of the item selected in the left column.
- On small screens, the two columns become two blocks, one below the other, and the page overflows vertically.

Sorting: folders first, then files. Alphabetical order, case-insensitive, with natural sorting of numbers
("Chap 2" before "Chap 10"): `a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })`.

Right column:

- Nothing selected: a message tells the user to select a file or a folder.
- A folder is selected: a button to download the folder as a ZIP file.
  - The ZIP is built in the browser (for instance with `fflate`), from the files the user is allowed to see
    (a student's ZIP never contains private folders).
  - Only ZIP: no TGZ.
- A file is selected: a header with the file name, a button to download it, and a button to copy the content
  if it is a text. Below the header, the preview:
  - Text: shown only if the file is smaller than 16 MB.
    - Source code: highlighted according to the language (`highlight.js`, already a dependency).
    - Markdown: two tabs, "Source" and "Preview" (`react-markdown`, already a dependency).
    - Highlighting and the Markdown preview are limited to files smaller than 512 KB.
      Above that, the text is shown without highlighting, and a message explains why.
  - PDF, image and video: previewed in the page.
  - Other files (or text files of 16 MB or more): a text gives the size of the file and asks the user
    to download it.

## Live updates

The tree is updated live for students and teachers (in `#/teacher/files` and in `#/student/[classroom]/files`):

- Every change of a teacher's hierarchy (files, folders, private flags, assignments) increments a version number
  stored for this teacher.
- The pages poll a light entrypoint returning this version (every 4 seconds, like `ActivityWatcher`),
  and reload the tree only when the version has changed.
- If the selected item disappears or becomes invisible, the selection is cleared.

## Backend

### Access rights

- Only the teacher can add, update or delete files and folders. Everything is read-only for students.
- A user logged as a student can download any file that is assigned to the current classroom and is not private.
  This must be checked on **every** download (file IDs can be guessed): the student's seat is in the classroom,
  one of the file's ancestor folders is assigned to the classroom, and none of them is private.
- The teacher can download any of their own files.

### Server details

- `file/get` must send the right `Content-Type` and `Content-Disposition: inline` (for the PDF, image and video
  previews), and support HTTP `Range` requests (otherwise the video cannot be seeked, especially in Safari).
- Text files are detected by MIME type, and by extension when the MIME type is generic
  (`application/octet-stream`), because files like `.py` or `.md` are often uploaded with a generic type.

### Database (draft)

- `classroom_folder`: `id`, `user` (owner), `parent` (NULL at the root), `name`, `private`.
- `classroom_folder_file`: `id`, `folder` (NOT NULL), `name`, `size`, `mime`. `UNIQUE (folder, name)`.
- `classroom_folder_assignment`: `folder`, `classroom`, primary key on both,
  `ON DELETE CASCADE` on both (deleting a classroom only removes the assignment).
- `classroom_user`: new column `files_version` for the live updates.
- `classroom_file_upload`: `folder` instead of `classroom`.

### Entrypoints (group `file` = 5, replacing the current ones)

- Teacher: `tree`, `folder-create`, `folder-update` (rename, move, private), `folder-delete`, `folder-assign`,
  `update` (rename, move), `delete`, `upload-init`, `upload-chunk`, `upload-complete`.
- Student or teacher: `classroom-tree` (the private folders are only included for the owner of the classroom,
  with their flag), `version`, `get`.

Each one needs its demo handler in `frontend/src/service/demo/entrypoint/file/` (see below).

### Class notes

The Markdown notes of a classroom (`file/notes-get` and `file/notes-set`) are not part of the file library anymore:
they are stored in their own table `classroom_notes` (one row per classroom, deleted with the classroom).

### Upgrade step

There is no migration mechanism yet: create an upgrade step that moves the existing data to the new tables.
It runs automatically (see `ensureStructure()` in `backend/www/api/db.php`) as long as the old table `classroom_files` exists.

1. The notes of each classroom (`notes.md` in `classroom_files`) are moved to the table `classroom_notes`.
2. For each teacher who has other files in `classroom_files`:
   1. Create a root folder `notes`, marked as private.
   2. For each classroom with files, create a sub-folder `notes/[classroom]` (named after the code of the classroom),
      assigned to this classroom.
   3. Move every file of `classroom_files` of this classroom into this sub-folder. The files keep their IDs,
      so their content stays where it is on the disk: only the database rows change.
3. The old tables `classroom_files` and `classroom_file_upload` are dropped.

The step must be idempotent: if it is interrupted, running it again must not duplicate anything.

## Demo mode

Demo mode works with IndexedDB: the files content is stored as Blobs in the IndexedDB replica,
and every new entrypoint has its TypeScript translation. Since the ZIP is built in the browser,
it works the same way in demo mode.

## Translations

Every message is translated in "fr", "en", "de" and "it".
