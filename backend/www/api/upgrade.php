<?php

require_once __DIR__ . "/db.php";
require_once __DIR__ . "/file.php";

/**
 * Name of the old file in which the notes of a class room were stored (table `files`).
 */
const LEGACY_NOTES_FILE_NAME = "notes.md";

/**
 * Name of the private root folder that receives the old "Ressources pédagogiques".
 */
const LEGACY_ROOT_FOLDER_NAME = "notes";

/**
 * Move the data of the old tables `files` and `file_upload` (the "Ressources pédagogiques"
 * of the class rooms) to the file library, then drop these tables.
 * It is called by `ensureStructure()` (see `db.php`) as long as one of these tables exists.
 *
 * * The notes of each class room (`notes.md`) go to the table `notes`.
 * * The other files of a class room go to the folder `notes/{code of the class room}`
 *   of its teacher, which is assigned to this class room. The root folder `notes` is private.
 *   The files keep their IDs: their content stays where it is on the disk.
 * * The uploads in progress are dropped.
 *
 * It is idempotent: if it is interrupted, running it again does not duplicate anything
 * (existing folders are reused, and the rows are inserted with `INSERT IGNORE`).
 */
function upgradeLegacyFiles(): void
{
    global $DB;

    // The uploads in progress are dropped first: they have a foreign key on `files`.
    if (legacyTableExists("file_upload")) {
        $stmt = $DB->query("SELECT `id` FROM `{$DB->table("file_upload")}`");
        $ids = array_column($stmt === false ? [] : $stmt->fetchAll(), "id");
        $DB->query("DROP TABLE `{$DB->table("file_upload")}`");
        foreach ($ids as $id) {
            deleteFileContent(getFileUploadPath((int) $id));
        }
    }

    if (legacyTableExists("files")) {
        $stmt = $DB->query(
            "SELECT `f`.`id`, `f`.`classroom`, `f`.`name`, `f`.`size`, `f`.`mime`, `c`.`user`, `c`.`code`
             FROM `{$DB->table("files")}` AS `f`
             JOIN `{$DB->table("class")}` AS `c` ON `c`.`id` = `f`.`classroom`
             ORDER BY `f`.`id`"
        );
        $rows = $stmt === false ? [] : $stmt->fetchAll();
        $notesPaths = [];
        $DB->begin();
        try {
            foreach ($rows as $row) {
                if (mb_strtolower($row["name"]) === LEGACY_NOTES_FILE_NAME) {
                    $notesPaths[] = upgradeLegacyNotes($row);
                } else {
                    upgradeLegacyFile($row);
                }
            }
            $DB->commit();
        } catch (Exception $exception) {
            $DB->rollback();
            throw $exception;
        }
        // `DROP TABLE` commits implicitly: it must stay out of the transaction.
        $DB->query("DROP TABLE `{$DB->table("files")}`");
        foreach ($notesPaths as $path) {
            deleteFileContent($path);
        }
        error_log("[upgrade] " . count($rows) . " file(s) moved to the file library.");
    }
}

/**
 * Does this table (name without prefix) exist in the database?
 */
function legacyTableExists(string $table): bool
{
    global $DB;

    $stmt = $DB->query(
        "SELECT 1 FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = ?",
        $DB->table($table)
    );
    return $stmt !== false && $stmt->fetch() !== false;
}

/**
 * Copy the notes of a class room into the table `notes` (if they are not there yet).
 *
 * @param array $row Row of the old table `files`, with `user` and `code` of its class room.
 * @return string Path of the old content, to delete once the upgrade is committed.
 */
function upgradeLegacyNotes(array $row): string
{
    global $DB;

    $path = getFilePath((int) $row["id"], $row["name"]);
    $content = is_file($path) ? file_get_contents($path) : "";
    if ($content === false) {
        throw new Exception("Unable to read the notes of class room \"{$row["code"]}\": \"$path\".");
    }
    $DB->query(
        "INSERT IGNORE INTO `{$DB->table("notes")}` (`classroom`, `content`) VALUES (?, ?)",
        (int) $row["classroom"],
        $content
    );
    return $path;
}

/**
 * Move a file of a class room to the folder `notes/{code}` of its teacher, keeping its ID.
 *
 * @param array $row Row of the old table `files`, with `user` and `code` of its class room.
 */
function upgradeLegacyFile(array $row): void
{
    global $DB;

    $user = (int) $row["user"];
    $classroom = (int) $row["classroom"];
    $root = getOrCreateLegacyFolder($user, null, LEGACY_ROOT_FOLDER_NAME, true);
    $folder = getOrCreateLegacyFolder($user, $root, $row["code"], false);
    $DB->query(
        "INSERT IGNORE INTO `{$DB->table("folder_assignment")}` (`folder`, `classroom`) VALUES (?, ?)",
        $folder,
        $classroom
    );
    $DB->query(
        "INSERT IGNORE INTO `{$DB->table("folder_file")}` (`id`, `folder`, `name`, `size`, `mime`)
         VALUES (?, ?, ?, ?, ?)",
        (int) $row["id"],
        $folder,
        $row["name"],
        (int) $row["size"],
        $row["mime"]
    );
}

/**
 * @return int The ID of the folder `$name` in `$parent` (`null` for the root), created if needed.
 */
function getOrCreateLegacyFolder(int $user, ?int $parent, string $name, bool $private): int
{
    global $DB;

    $stmt = $parent === null
        ? $DB->query(
            "SELECT `id` FROM `{$DB->table("folder")}` WHERE `user` = ? AND `parent` IS NULL AND `name` = ?",
            $user,
            $name
        )
        : $DB->query(
            "SELECT `id` FROM `{$DB->table("folder")}` WHERE `parent` = ? AND `name` = ?",
            $parent,
            $name
        );
    $row = $stmt === false ? false : $stmt->fetch();
    if ($row !== false) {
        return (int) $row["id"];
    }

    $DB->query(
        "INSERT INTO `{$DB->table("folder")}` (`user`, `parent`, `name`, `private`) VALUES (?, ?, ?, ?)",
        $user,
        $parent,
        $name,
        $private ? 1 : 0
    );
    $id = (int) $DB->lastId();
    bumpFilesVersion($user);
    return $id;
}
