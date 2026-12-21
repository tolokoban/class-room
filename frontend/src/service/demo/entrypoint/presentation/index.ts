import { DemoHandler } from "../../context";
import add from "./add";
import broadcast from "./broadcast";
import remove from "./delete";
import duplicate from "./duplicate";
import folderAdd from "./folder-add";
import folderDelete from "./folder-delete";
import folderUpdate from "./folder-update";
import imageAdd from "./image-add";
import imageDelete from "./image-delete";
import imageGet from "./image-get";
import imageList from "./image-list";
import imageUpdate from "./image-update";
import slides from "./slides";
import slidesSet from "./slides-set";
import tree from "./tree";
import update from "./update";

export const PRESENTATION: Record<string, DemoHandler> = {
  add,
  broadcast,
  delete: remove,
  duplicate,
  "folder-add": folderAdd,
  "folder-delete": folderDelete,
  "folder-update": folderUpdate,
  "image-add": imageAdd,
  "image-delete": imageDelete,
  "image-get": imageGet,
  "image-list": imageList,
  "image-update": imageUpdate,
  slides,
  "slides-set": slidesSet,
  tree,
  update,
};
