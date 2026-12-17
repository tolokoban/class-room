import React from "react";

import { isPagedActivity } from "@/utils/activity";

import { ACTIVITIES } from "../activities";
import { ActivityTree } from "../hooks";

const PICKABLE_ACTIVITIES = removePagedActivities(ACTIVITIES, "");

/** The activities to display, and the folders expanded (at first, the ones of `value`). */
export function useActivityPicker(value: string) {
  const [expanded, setExpanded] = React.useState(() => listAncestors(value));
  const tree: ActivityTree = {
    isExpanded: (path) => expanded.includes(path),
    toggle: (path) =>
      setExpanded((current) =>
        current.includes(path) ? current.filter((item) => item !== path) : [...current, path],
      ),
  };

  return { activities: PICKABLE_ACTIVITIES, tree };
}

/** @returns `["security", "security/cypher"]` for `security/cypher/pigpen`. */
function listAncestors(code: string): string[] {
  const parts = code.split("/");
  return parts.slice(1).map((_, index) => parts.slice(0, index + 1).join("/"));
}

/** @returns The activities without the paged ones, nor the folders that become empty. */
function removePagedActivities(activities: typeof ACTIVITIES, prefix: string): typeof ACTIVITIES {
  return activities.flatMap(([name, children]): typeof ACTIVITIES => {
    const code = `${prefix}${name}`;
    if (!children) return isPagedActivity(code) ? [] : [[name]];

    const items = removePagedActivities(children, `${code}/`);
    return items.length > 0 ? [[name, items]] : [];
  });
}
