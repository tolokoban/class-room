import { DemoHandler } from "../../context";
import add from "./add";
import remove from "./delete";
import list from "./list";
import screenGet from "./screen-get";
import screenSet from "./screen-set";
import update from "./update";

export const CLASS: Record<string, DemoHandler> = {
  add,
  delete: remove,
  list,
  "screen-get": screenGet,
  "screen-set": screenSet,
  update,
};
