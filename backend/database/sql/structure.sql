-- Every table name is prefixed with `classroom_` (see `$DB_PRFX` in backend/www/api/env.php).

CREATE TABLE `classroom_role` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  `name` VARCHAR(32) NOT NULL,
  UNIQUE (`name`)
);

CREATE TABLE `classroom_user` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `login` VARCHAR(255) NOT NULL,
  -- Hashed with PHP's `password_hash()`.
  `password` VARCHAR(255) NOT NULL,
  -- Incremented on every change of the file library of this user (folders, files and
  -- assignments): the pages showing the library poll it (`file/version`) to stay up to date.
  `files_version` BIGINT NOT NULL DEFAULT 0,
  UNIQUE (`login`)
);

CREATE TABLE `classroom_user_role` (
  `user` integer NOT NULL,
  `role` integer NOT NULL,
  PRIMARY KEY (`user`, `role`)
);
ALTER TABLE `classroom_user_role` ADD FOREIGN KEY (`user`) REFERENCES `classroom_user` (`id`) ON DELETE CASCADE;
ALTER TABLE `classroom_user_role` ADD FOREIGN KEY (`role`) REFERENCES `classroom_role` (`id`) ON DELETE CASCADE;

CREATE TABLE `classroom_class` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  -- Author (with role "teacher").
  `user` integer NOT NULL,
  -- The code to give to the students to access the class.
  `code` VARCHAR(255) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  -- Markdown description of this class room.
  `description` TEXT NOT NULL,
  -- The code of the activity to display to the student, or NULL
  `activity` VARCHAR(255) DEFAULT NULL,
  -- Maximum number of students that can join this class room at the same time (see table `seat`).
  `max_students` integer NOT NULL DEFAULT 24,
  -- Room of the signaling server (https://signal.tolokoban.org) where the teacher shares their screen,
  -- or NULL if there is no screen sharing (see `class/screen-set` and `class/screen-get`).
  `screen` VARCHAR(64) DEFAULT NULL,
  -- Last time (Unix timestamp in seconds) the teacher confirmed that the screen sharing is still alive.
  `screen_heartbeat` integer DEFAULT NULL,
  UNIQUE (`code`)
);
ALTER TABLE `classroom_class` ADD FOREIGN KEY (`user`) REFERENCES `classroom_user` (`id`) ON DELETE CASCADE;

CREATE TABLE `classroom_activity` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  `code` VARCHAR(255) NOT NULL,
  `classroom` integer NOT NULL,
  -- Unique identifier for the student's computer
  `computer` VARCHAR(255) NOT NULL,
  -- Student's nickname
  `nickname` VARCHAR(255) NOT NULL,
  -- Choices made in the quiz
  `result` TEXT,
  -- A nickname can only be used once per activity in a class room.
  UNIQUE (`classroom`, `code`, `nickname`)
);
ALTER TABLE `classroom_activity` ADD FOREIGN KEY (`classroom`) REFERENCES `classroom_class` (`id`) ON DELETE CASCADE;

-- The last class room entered by each student.
CREATE TABLE `classroom_room` (
  -- Unique identifier for the student's computer.
  `computer` VARCHAR(255) NOT NULL,
  -- Student's nickname.
  `nickname` VARCHAR(255) NOT NULL,
  `classroom` integer NOT NULL,
  -- Last time the student entered this class room.
  `time` DATETIME NOT NULL,
  PRIMARY KEY (`computer`)
);
ALTER TABLE `classroom_room` ADD FOREIGN KEY (`classroom`) REFERENCES `classroom_class` (`id`) ON DELETE CASCADE;

-- Folders of the file library of a teacher (see `#/teacher/files`).
-- A folder is visible in the class rooms it is assigned to (table `folder_assignment`),
-- and so are all its descendants. A private folder, and all its descendants,
-- are never visible to the students.
-- The names are unique in a folder: the PHP code checks it for the root folders
-- (`parent` is NULL, and NULL values are never equal in a UNIQUE constraint).
CREATE TABLE `classroom_folder` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  -- Owner (with role "teacher").
  `user` integer NOT NULL,
  -- Parent folder, or NULL for a root folder.
  `parent` integer NULL,
  `name` VARCHAR(255) NOT NULL,
  -- 1 if the students must not see this folder (and its descendants).
  `private` TINYINT NOT NULL DEFAULT 0,
  UNIQUE (`parent`, `name`)
);
ALTER TABLE `classroom_folder` ADD FOREIGN KEY (`user`) REFERENCES `classroom_user` (`id`) ON DELETE CASCADE;
ALTER TABLE `classroom_folder` ADD FOREIGN KEY (`parent`) REFERENCES `classroom_folder` (`id`) ON DELETE CASCADE;

-- Files of the file library of a teacher. There is no file at the root: each file has a folder.
-- The content is stored in `www/files/` (see `backend/www/api/file.php`).
CREATE TABLE `classroom_folder_file` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  `folder` integer NOT NULL,
  -- Name of the file, with its extension.
  `name` VARCHAR(255) NOT NULL,
  -- Size of the file in bytes.
  `size` BIGINT NOT NULL,
  `mime` VARCHAR(255) NOT NULL,
  UNIQUE (`folder`, `name`)
);
ALTER TABLE `classroom_folder_file` ADD FOREIGN KEY (`folder`) REFERENCES `classroom_folder` (`id`) ON DELETE CASCADE;

-- Class rooms in which a folder (and its descendants) is visible.
-- Deleting a class room only removes its assignments: the folders are kept.
CREATE TABLE `classroom_folder_assignment` (
  `folder` integer NOT NULL,
  `classroom` integer NOT NULL,
  PRIMARY KEY (`folder`, `classroom`)
);
ALTER TABLE `classroom_folder_assignment` ADD FOREIGN KEY (`folder`) REFERENCES `classroom_folder` (`id`) ON DELETE CASCADE;
ALTER TABLE `classroom_folder_assignment` ADD FOREIGN KEY (`classroom`) REFERENCES `classroom_class` (`id`) ON DELETE CASCADE;

-- Files of table `folder_file` being uploaded by chunks:
-- `file/upload-init`, `file/upload-chunk` and `file/upload-complete`.
-- The content is stored in `www/files/uploads/` (see `backend/www/api/file.php`).
CREATE TABLE `classroom_folder_upload` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  -- Owner (with role "teacher").
  `user` integer NOT NULL,
  -- Target folder of a new file, or NULL when a file is replaced.
  `folder` integer NULL,
  -- File to replace, or NULL to add a new file.
  `file` integer NULL,
  -- Name of the file, with its extension but without any folder.
  `name` VARCHAR(255) NOT NULL,
  `mime` VARCHAR(255) NOT NULL,
  -- Declared size of the file in bytes.
  `size` BIGINT NOT NULL,
  -- Number of bytes received so far.
  `received` BIGINT NOT NULL DEFAULT 0,
  -- UNIX timestamp of the last change.
  `time` BIGINT NOT NULL
);
ALTER TABLE `classroom_folder_upload` ADD FOREIGN KEY (`user`) REFERENCES `classroom_user` (`id`) ON DELETE CASCADE;
ALTER TABLE `classroom_folder_upload` ADD FOREIGN KEY (`folder`) REFERENCES `classroom_folder` (`id`) ON DELETE CASCADE;
ALTER TABLE `classroom_folder_upload` ADD FOREIGN KEY (`file`) REFERENCES `classroom_folder_file` (`id`) ON DELETE CASCADE;

-- Markdown notes of the teacher about a class room (`file/notes-get` and `file/notes-set`).
CREATE TABLE `classroom_notes` (
  `classroom` integer PRIMARY KEY,
  `content` MEDIUMTEXT NOT NULL
);
ALTER TABLE `classroom_notes` ADD FOREIGN KEY (`classroom`) REFERENCES `classroom_class` (`id`) ON DELETE CASCADE;

-- Folders of the tree of activities (see `#/teacher/{classroom}/home`) that the teacher
-- has expanded in a class room (`activity/tree-get` and `activity/tree-set`).
-- No row means that all the folders are collapsed.
CREATE TABLE `classroom_activity_tree` (
  `classroom` integer PRIMARY KEY,
  -- JSON: string[], the paths of the expanded folders, e.g. `["security", "security/cypher"]`.
  `expanded` TEXT NOT NULL
);
ALTER TABLE `classroom_activity_tree` ADD FOREIGN KEY (`classroom`) REFERENCES `classroom_class` (`id`) ON DELETE CASCADE;

-- The students that have joined a class room. A seat is reserved for a computer
-- until the teacher frees it (see `room/kick`). The number of seats of a class room
-- is limited by `class.max_students`.
CREATE TABLE `classroom_seat` (
  `classroom` integer NOT NULL,
  -- Unique identifier for the student's computer.
  `computer` VARCHAR(255) NOT NULL,
  -- Student's nickname: only one seat can use it in a class room.
  `nickname` VARCHAR(255) NOT NULL,
  -- Last time the student was seen in this class room.
  `time` DATETIME NOT NULL,
  PRIMARY KEY (`classroom`, `computer`),
  UNIQUE (`classroom`, `nickname`)
);
ALTER TABLE `classroom_seat` ADD FOREIGN KEY (`classroom`) REFERENCES `classroom_class` (`id`) ON DELETE CASCADE;

-- Generic activities of type "Production écrite" ("written production"), defined by a teacher.
CREATE TABLE `classroom_written` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  -- Author (with role "teacher").
  `user` integer NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  -- Markdown description of what is expected from the students.
  `description` TEXT NOT NULL,
  -- Duration of the exercise, in minutes.
  `duration` integer NOT NULL,
  -- The uploaded files are deleted this number of hours after the end of the exercise.
  `expiration` integer NOT NULL DEFAULT 24,
  -- JSON: Array<{ name: string, mimeTypes: string[], maxSize: number }>
  -- An empty `mimeTypes` means that any type is accepted.
  `files` TEXT NOT NULL,
  UNIQUE (`user`, `name`)
);
ALTER TABLE `classroom_written` ADD FOREIGN KEY (`user`) REFERENCES `classroom_user` (`id`) ON DELETE CASCADE;

-- A written production assigned to a class room, with the state of its timer.
-- Times are UNIX timestamps in seconds.
-- * Not started: `end_time` and `remaining` are NULL.
-- * Running: `end_time` is set.
-- * Paused: `remaining` (seconds) is set.
CREATE TABLE `classroom_written_assignment` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  `written` integer NOT NULL,
  `classroom` integer NOT NULL,
  `end_time` BIGINT DEFAULT NULL,
  `remaining` integer DEFAULT NULL,
  -- Hours added by the teacher to the expiration of the files.
  `extension` integer NOT NULL DEFAULT 0,
  -- When the uploaded files must be deleted (`end_time` + `expiration` + `extension`), NULL if not started.
  -- It does not change while the timer is paused.
  `expires_at` BIGINT DEFAULT NULL,
  -- Position of the written production in the list of the class room (ascending order).
  `position` integer NOT NULL DEFAULT 0,
  UNIQUE (`written`, `classroom`)
);
ALTER TABLE `classroom_written_assignment` ADD FOREIGN KEY (`written`) REFERENCES `classroom_written` (`id`) ON DELETE CASCADE;
ALTER TABLE `classroom_written_assignment` ADD FOREIGN KEY (`classroom`) REFERENCES `classroom_class` (`id`) ON DELETE CASCADE;

-- Files attached by the teacher to a written production, that the students can download
-- while it is the current activity of their class room (see `written/attachment-get`).
-- They are shared by all the class rooms the written production is assigned to, and never expire.
-- The content is stored in `www/files/written/attachments/` (see `backend/www/api/written.php`).
-- A Markdown description can link to an attachment with `[text](attachment:name.ext)`.
CREATE TABLE `classroom_written_attachment` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  `written` integer NOT NULL,
  -- Name of the file, with its extension but without any folder.
  -- Uploading a file with the same name replaces the previous one.
  `name` VARCHAR(255) NOT NULL,
  `mime` VARCHAR(255) NOT NULL,
  -- Extension of the stored file, deduced from its mime type.
  `ext` VARCHAR(16) NOT NULL,
  -- Declared size of the file in bytes.
  `size` BIGINT NOT NULL,
  -- Number of bytes received so far.
  `received` BIGINT NOT NULL DEFAULT 0,
  -- 0 while the chunks are being sent, 1 once the file is complete.
  `complete` TINYINT NOT NULL DEFAULT 0,
  -- UNIX timestamp of the last change.
  `time` BIGINT NOT NULL,
  INDEX (`written`, `name`)
);
ALTER TABLE `classroom_written_attachment` ADD FOREIGN KEY (`written`) REFERENCES `classroom_written` (`id`) ON DELETE CASCADE;

-- Files uploaded by the students for a written production.
-- The content is stored in `www/files/written/` (see `backend/www/api/written.php`).
CREATE TABLE `classroom_written_upload` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  `assignment` integer NOT NULL,
  -- Owner of the upload.
  `computer` VARCHAR(255) NOT NULL,
  -- Nickname of the student when the file was uploaded.
  `nickname` VARCHAR(255) NOT NULL,
  -- Field `name` of the expected file.
  `slot` VARCHAR(255) NOT NULL,
  -- Original name of the uploaded file.
  `original` VARCHAR(255) NOT NULL,
  `mime` VARCHAR(255) NOT NULL,
  -- Extension of the file, deduced from its mime type.
  `ext` VARCHAR(16) NOT NULL,
  -- Declared size of the file in bytes.
  `size` BIGINT NOT NULL,
  -- Number of bytes received so far.
  `received` BIGINT NOT NULL DEFAULT 0,
  -- 0 while the chunks are being sent, 1 once the file is complete.
  `complete` TINYINT NOT NULL DEFAULT 0,
  -- 1 if the file has been completed after the end of the timer.
  `late` TINYINT NOT NULL DEFAULT 0,
  -- UNIX timestamp of the last change.
  `time` BIGINT NOT NULL,
  INDEX (`assignment`, `computer`, `slot`)
);
ALTER TABLE `classroom_written_upload` ADD FOREIGN KEY (`assignment`) REFERENCES `classroom_written_assignment` (`id`) ON DELETE CASCADE;

-- Temporary accesses to an activity, created by a teacher (see `#/teacher/access`).
-- Whoever opens `#/access/{id}` before the expiration, and types the password, sees the activity
-- as the fake student "Stagiaire" of the fake class room "Atelier": in this "temporary-access mode",
-- everything is stored in the browser (IndexedDB), nothing is sent to this backend.
CREATE TABLE `classroom_access` (
  -- Random token of 32 hexadecimal chars: it must not be guessable.
  `id` VARCHAR(32) PRIMARY KEY,
  -- Author (with role "teacher").
  `user` integer NOT NULL,
  -- Short title, for the teacher to remember why they have created this access.
  `title` VARCHAR(255) NOT NULL,
  -- Code of the activity: the path after `#/student/{classroom}/activity/`, e.g. `security/cypher/vigenere`.
  `activity` VARCHAR(255) NOT NULL,
  -- Hashed with PHP's `password_hash()`.
  `password` VARCHAR(255) NOT NULL,
  -- UNIX timestamp (seconds) after which the access is refused.
  `expiration` BIGINT NOT NULL
);
ALTER TABLE `classroom_access` ADD FOREIGN KEY (`user`) REFERENCES `classroom_user` (`id`) ON DELETE CASCADE;

-- Folders of the slides presentations of a teacher (see `#/teacher/presentations`).
-- They are not related to the folders of the file library (table `folder`).
-- The names do not need to be unique.
CREATE TABLE `classroom_presentation_folder` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  -- Owner (with role "teacher").
  `user` integer NOT NULL,
  -- Parent folder, or NULL for a root folder.
  `parent` integer NULL,
  `name` VARCHAR(255) NOT NULL
);
ALTER TABLE `classroom_presentation_folder` ADD FOREIGN KEY (`user`) REFERENCES `classroom_user` (`id`) ON DELETE CASCADE;
ALTER TABLE `classroom_presentation_folder` ADD FOREIGN KEY (`parent`) REFERENCES `classroom_presentation_folder` (`id`) ON DELETE CASCADE;

-- Slides presentations of a teacher, usable in any of their class rooms.
CREATE TABLE `classroom_presentation` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  -- Author (with role "teacher").
  `user` integer NOT NULL,
  -- Folder of the presentation, or NULL if it is at the root.
  `folder` integer NULL,
  -- The names do not need to be unique.
  `name` VARCHAR(255) NOT NULL,
  -- Incremented each time the slides are saved, to detect simultaneous editions.
  `revision` integer NOT NULL DEFAULT 0,
  -- Styles of the whole presentation (fonts, colors… of the titles), in JSON
  -- (see `SlideStyle` in the frontend), or NULL for the default ones.
  -- Saved with the slides (`presentation/slides-set`).
  `style` TEXT DEFAULT NULL
);
ALTER TABLE `classroom_presentation` ADD FOREIGN KEY (`user`) REFERENCES `classroom_user` (`id`) ON DELETE CASCADE;
ALTER TABLE `classroom_presentation` ADD FOREIGN KEY (`folder`) REFERENCES `classroom_presentation_folder` (`id`) ON DELETE CASCADE;

-- Slides of a presentation: exactly one of `markdown` and `activity` is not NULL.
-- All the rows of a presentation are replaced each time it is saved: do not reference them.
CREATE TABLE `classroom_presentation_slide` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  `presentation` integer NOT NULL,
  -- Position of the slide in the presentation (ascending order).
  `position` integer NOT NULL,
  -- Content of a markdown slide, in the language of the teacher.
  `markdown` MEDIUMTEXT DEFAULT NULL,
  -- Code of the activity of an activity slide, e.g. `AI/RAG` or `written/12`.
  -- Empty if the teacher has not chosen the activity yet.
  `activity` VARCHAR(255) DEFAULT NULL,
  -- A disabled slide stays in the presentation, but is grayed out in the editor.
  `enabled` TINYINT NOT NULL DEFAULT 1,
  -- Tags of the slide, separated by spaces (e.g. `TITLE TWO-COLUMNS`), for custom styles.
  -- A tag is made of uppercase letters (A-Z), digits and dashes.
  `tags` VARCHAR(1024) NOT NULL DEFAULT '',
  INDEX (`presentation`, `position`)
);
ALTER TABLE `classroom_presentation_slide` ADD FOREIGN KEY (`presentation`) REFERENCES `classroom_presentation` (`id`) ON DELETE CASCADE;

-- Images of the slides of a presentation. In the markdown, `image:12` is the URL of image 12.
-- The content is stored in a file (see `getPresentationImagePath()` in `presentation.php`),
-- and its preview in another one (see `getPresentationPreviewPath()`).
-- They are only deleted explicitly (`image-delete`), or with their presentation.
CREATE TABLE `classroom_presentation_image` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  `presentation` integer NOT NULL,
  `mime` VARCHAR(127) NOT NULL,
  -- Size in bytes.
  `size` integer NOT NULL
);
ALTER TABLE `classroom_presentation_image` ADD FOREIGN KEY (`presentation`) REFERENCES `classroom_presentation` (`id`) ON DELETE CASCADE;
