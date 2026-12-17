import React from "react";

import { useServicePresentationTree } from "@/service/hooks/presentation";
import { ensureSelection, indexTree, TreeIndex, TreeSelection } from "@/utils/library";

/** Everything the components of `#/teacher/presentations` need. */
export interface Presentations {
  /** The presentations are the files of the tree, to display them in a `FileExplorer`. */
  index: TreeIndex;
  /** A selection of type `file` is a presentation. */
  selection: TreeSelection;
  setSelection(selection: TreeSelection): void;
}

/**
 * The presentations of the current teacher, with their folders.
 * A selection that disappears is cleared.
 */
export function usePresentations() {
  const { data, isLoading, error } = useServicePresentationTree();
  const [rawSelection, setSelection] = React.useState<TreeSelection>(null);
  const content = React.useMemo(
    () =>
      data && {
        index: indexTree({
          folders: data.folders.map((folder) => ({ ...folder, private: false })),
          files: data.presentations.map(({ id, folder, name }) => ({
            id,
            folder,
            name,
            size: 0,
            mime: "",
            kind: "presentation" as const,
          })),
        }),
      },
    [data],
  );
  const presentations: Presentations | undefined = content && {
    ...content,
    selection: ensureSelection(content.index, rawSelection),
    setSelection,
  };

  return { isLoading, error, presentations };
}
