import { DemoHandler } from "../../context";
import classroomTree from "./classroom-tree";
import remove from "./delete";
import folderAssign from "./folder-assign";
import folderCreate from "./folder-create";
import folderDelete from "./folder-delete";
import folderUpdate from "./folder-update";
import get from "./get";
import notesGet from "./notes-get";
import notesSet from "./notes-set";
import tree from "./tree";
import update from "./update";
import uploadChunk from "./upload-chunk";
import uploadComplete from "./upload-complete";
import uploadInit from "./upload-init";
import version from "./version";

/**
 * Keys are the names of the folders in `backend/www/api/entrypoint/file/`.
 */
export const FILE: Record<string, DemoHandler> = {
  "classroom-tree": classroomTree,
  delete: remove,
  "folder-assign": folderAssign,
  "folder-create": folderCreate,
  "folder-delete": folderDelete,
  "folder-update": folderUpdate,
  get,
  "notes-get": notesGet,
  "notes-set": notesSet,
  tree,
  update,
  "upload-chunk": uploadChunk,
  "upload-complete": uploadComplete,
  "upload-init": uploadInit,
  version,
};
