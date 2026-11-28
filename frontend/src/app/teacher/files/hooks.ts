import React from "react";

import { Notif } from "@/components/Notification";
import { ClassItem } from "@/service/calls/class";
import { useServiceClassList } from "@/service/hooks/class";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { useFilesVersionWatcher, useServiceFileTree } from "@/service/hooks/file";
import {
  AssignableFolder,
  ensureSelection,
  getFolderVisibility,
  indexTree,
  TreeIndex,
  TreeSelection,
} from "@/utils/library";

/** Everything the components of `#/teacher/files` need about the library. */
export interface Library {
  /** The folders with their own `private` flag and their direct assignments. */
  index: TreeIndex<AssignableFolder>;
  /** The same tree for the `FileExplorer`, with the inherited `private` flags. */
  explorerIndex: TreeIndex;
  classrooms: ClassItem[];
  selection: TreeSelection;
  setSelection(selection: TreeSelection): void;
}

/**
 * The whole library of the current teacher, kept up to date (see `useFilesVersionWatcher()`).
 * A selection that disappears (after a live update) is cleared.
 */
export function useLibrary() {
  useFilesVersionWatcher();
  const tree = useServiceFileTree();
  const classes = useServiceClassList();
  const [rawSelection, setSelection] = React.useState<TreeSelection>(null);
  const indexes = React.useMemo(() => {
    if (!tree.data) return undefined;

    const index = indexTree<AssignableFolder>(tree.data);
    const folders = tree.data.folders.map((folder) => ({
      ...folder,
      private: getFolderVisibility(index, folder.parent, folder).private,
    }));
    return { index, explorerIndex: indexTree({ folders, files: tree.data.files }) };
  }, [tree.data]);
  const library: Library | undefined = indexes && {
    ...indexes,
    classrooms: classes.data ?? [],
    selection: ensureSelection(indexes.index, rawSelection),
    setSelection,
  };

  return { isLoading: tree.isLoading, error: tree.error ?? classes.error, library };
}

/**
 * @returns A function running an action of the library: errors are notified (translated),
 * and the result says if it succeeded.
 */
export function useLibraryAction() {
  const translateError = useApiErrorTranslator();
  return async (action: () => Promise<unknown>): Promise<boolean> => {
    try {
      await action();
      return true;
    } catch (error) {
      Notif.error(translateError(error).message);
      return false;
    }
  };
}
