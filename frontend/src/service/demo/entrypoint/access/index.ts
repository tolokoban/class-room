import { DemoHandler } from "../../context";
import add from "./add";
import check from "./check";
import remove from "./delete";
import extend from "./extend";
import list from "./list";
import open from "./open";
import password from "./password";

export const ACCESS: Record<string, DemoHandler> = {
  add,
  check,
  delete: remove,
  extend,
  list,
  open,
  password,
};
