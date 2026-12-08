import { useRouteParamAsString } from "@/app/routes";
import { Notif } from "@/components/Notification";
import { useServiceActivityTree, useServiceActivityTreeSet } from "@/service/hooks/activity";
import { useApiErrorTranslator } from "@/service/hooks/apiError";

import { ACTIVITIES } from "./activities";

export interface ActivityTree {
  /** Is the folder at `path` (e.g. `"security/cypher"`) expanded? */
  isExpanded(this: void, path: string): boolean;
  /** Expand or collapse the folder at `path`, and save it for the current class room. */
  toggle(this: void, path: string): void;
}

/** Paths of all the folders of `ACTIVITIES`, e.g. `"security/cypher"`. */
const FOLDER_PATHS = new Set(listFolderPaths(ACTIVITIES, []));

/**
 * Expanded/collapsed state of the folders of the tree of activities,
 * stored in the database for the class room of the current route.
 * All the folders are collapsed while loading, or if nothing has been stored yet.
 * The paths of folders that do not exist anymore are dropped at the next save.
 */
export function useActivityTree(): ActivityTree {
  const classroom = useRouteParamAsString("classroom", "0");
  const tree = useServiceActivityTree(classroom);
  const service = useServiceActivityTreeSet();
  const translateError = useApiErrorTranslator();
  const expanded = tree.data ?? [];

  return {
    isExpanded: (path) => expanded.includes(path),
    toggle(path) {
      const next = expanded.includes(path)
        ? expanded.filter((item) => item !== path)
        : [...expanded, path];
      service
        .mutate({
          classroomCode: classroom,
          expanded: next.filter((item) => FOLDER_PATHS.has(item)),
        })
        .catch((error: unknown) => Notif.error(translateError(error)));
    },
  };
}

/**
 * @returns The paths of all the folders (activities with children) of `activities`, recursively.
 */
function listFolderPaths(activities: typeof ACTIVITIES, parent: string[]): string[] {
  return activities.flatMap(([name, children]) => {
    if (!children) return [];

    const path = [...parent, name];
    return [path.join("/"), ...listFolderPaths(children, path)];
  });
}
