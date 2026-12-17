import React from "react";

import { useRouteParamAsString } from "@/app/routes";

import { INFOS } from "../activities";
import { ActivityTree, SelectedActivity } from "../hooks";

/**
 * @returns The hash URL of the activity page at `path`, for the classroom of the current route,
 * or `undefined` if there is no classroom in this route.
 */
export function useActivityHref(path: string[]): string | undefined {
  const classroom = useRouteParamAsString("classroom");
  if (!classroom) return undefined;

  return `#/student/${classroom}/activity/${path.join("/")}`;
}

/**
 * Everything an `ActivityNode` needs to display the activity (or group of activities) at `path`.
 * `href` and `select` are only meaningful for an activity, and `expanded`
 * and `toggle` for a group (`isFolder`).
 */
export function useActivityNode(
  path: string[],
  isFolder: boolean,
  tree: ActivityTree,
  onSelect: (activity: SelectedActivity) => void,
) {
  const key = path.join("/");
  const info = INFOS[key] ?? {};
  const title = info.title ?? path[path.length - 1] ?? "";
  const href = useActivityHref(path);

  return {
    path,
    code: key,
    title,
    description: info.description,
    href,
    /** Replaces the navigation to `href`, which is still used to open the activity in a new tab. */
    select(evt: React.MouseEvent) {
      evt.preventDefault();
      onSelect({ code: key, title });
    },
    expanded: isFolder && tree.isExpanded(key),
    toggle: () => tree.toggle(key),
  };
}
