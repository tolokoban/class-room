import React from "react";

import { useRouteParamAsString } from "@/app/routes";
import { ClassroomReader } from "@/service/calls/file";
import { useFilesVersionWatcher, useServiceClassroomTree } from "@/service/hooks/file";
import { State } from "@/state";
import { ensureSelection, indexTree, TreeSelection } from "@/utils/library";

/**
 * The library of the teacher as it is seen in the current class room, kept up to date.
 * A student identifies with their computer; the teacher does not need to.
 * A selection that disappears (after a live update) is cleared.
 */
export function useClassroomFiles() {
  const classroomCode = useRouteParamAsString("classroom");
  const user = State.user.useValue();
  const computer = State.computer.useValue();
  const reader: ClassroomReader = React.useMemo(
    () => (typeof user === "string" ? { classroomCode, computer } : { classroomCode }),
    [classroomCode, computer, user],
  );
  useFilesVersionWatcher(reader);
  const tree = useServiceClassroomTree(reader);
  const index = React.useMemo(() => (tree.data ? indexTree(tree.data) : undefined), [tree.data]);
  const [rawSelection, setSelection] = React.useState<TreeSelection>(null);
  const selection = index ? ensureSelection(index, rawSelection) : null;

  return {
    isLoading: tree.isLoading,
    error: tree.error,
    index,
    reader,
    selection,
    setSelection,
  };
}
