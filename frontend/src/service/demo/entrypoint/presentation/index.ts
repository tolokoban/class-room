import { DemoHandler } from "../../context";
import add from "./add";
import remove from "./delete";
import folderAdd from "./folder-add";
import folderDelete from "./folder-delete";
import folderUpdate from "./folder-update";
import imageAdd from "./image-add";
import imageGet from "./image-get";
import slides from "./slides";
import slidesSet from "./slides-set";
import tree from "./tree";
import update from "./update";

export const PRESENTATION: Record<string, DemoHandler> = {
  add,
  delete: remove,
  "folder-add": folderAdd,
  "folder-delete": folderDelete,
  "folder-update": folderUpdate,
  "image-add": imageAdd,
  "image-get": imageGet,
  slides,
  "slides-set": slidesSet,
  tree,
  update,
};
