import { useModal } from "@tolokoban/ui";
import React from "react";

import { useRouteParamAsString } from "@/app/routes";

import { INFOS } from "../activities";
import { ActivityTree } from "../hooks";
import { ActivityMenu } from "./ActivityMenu";

/**
 * @returns The hash URL of the activity page at `path`,
 * for the classroom of the current route.
 */
export function useActivityHref(path: string[]): string {
  const classroom = useRouteParamAsString("classroom", "0");
  return `#/student/${classroom}/activity/${path.join("/")}`;
}

/**
 * @returns A click handler that opens a modal letting the teacher
 * open the activity, set it as the current one, or see the results.
 */
export function useActivityMenu(path: string[], title: string) {
  const modal = useModal();
  const classroom = useRouteParamAsString("classroom", "0");

  return (evt: React.MouseEvent) => {
    evt.preventDefault();
    const hide = modal.show({
      content: (
        <ActivityMenu
          classroom={classroom}
          activity={path.join("/")}
          title={title}
          onClose={() => hide()}
        />
      ),
    });
  };
}

/**
 * Everything an `ActivityNode` needs to display the activity (or group of activities) at `path`.
 * `href` and `openMenu` are only meaningful for an activity, and `expanded`
 * and `toggle` for a group (`isFolder`).
 */
export function useActivityNode(path: string[], isFolder: boolean, tree: ActivityTree) {
  const key = path.join("/");
  const info = INFOS[key] ?? {};
  const title = info.title ?? path[path.length - 1] ?? "";
  const href = useActivityHref(path);
  const openMenu = useActivityMenu(path, title);

  return {
    path,
    title,
    description: info.description,
    href,
    openMenu,
    expanded: isFolder && tree.isExpanded(key),
    toggle: () => tree.toggle(key),
  };
}
