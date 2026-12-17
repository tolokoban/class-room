import React from "react";

import { useConfirm } from "@/components/Confirm";
import { useApiAction } from "@/service/hooks/apiAction";
import { useServiceFileUpdate, useServiceFolderUpdate } from "@/service/hooks/file";
import {
  FolderVisibility,
  getFolderLabel,
  getFolderVisibility,
  getMoveTargets,
  isSameVisibility,
} from "@/utils/library";

import { Library } from "../../hooks";
import { useTranslation } from "./translation";

import Styles from "./MoveTo.module.css";

/** Value of the combo for the root (only for a folder). */
export const ROOT = "root";

/**
 * State of `MoveTo`: the target folder, and the move itself.
 * Before moving, the visibility (class rooms and private flag) is compared:
 * if it changes, the teacher is warned and must confirm.
 */
export function useMoveTo(
  library: Library,
  item: { type: "folder"; id: number } | { type: "file"; id: number },
) {
  const tr = useTranslation();
  const confirm = useConfirm();
  const run = useApiAction();
  const updateFolder = useServiceFolderUpdate();
  const updateFile = useServiceFileUpdate();
  const { index } = library;
  const folder = item.type === "folder" ? (index.folders.get(item.id) ?? null) : null;
  const currentParent = folder ? folder.parent : (index.files.get(item.id)?.folder ?? null);
  const current = currentParent === null ? ROOT : String(currentParent);
  const [target, setTarget] = React.useState(current);
  React.useEffect(() => setTarget(current), [current]);
  const targets = getMoveTargets(index, folder ? folder.id : null).map((candidate) => ({
    id: candidate.id,
    label: getFolderLabel(index, candidate.id),
  }));
  const describe = (visibility: FolderVisibility) => describeVisibility(library, visibility, tr);
  const move = async () => {
    const parent = target === ROOT ? null : Number(target);
    const before = getFolderVisibility(index, currentParent, folder);
    const after = getFolderVisibility(index, parent, folder);
    if (!isSameVisibility(before, after)) {
      const confirmed = await confirm({
        title: tr.warningTitle,
        content: (
          <div className={Styles.warning}>{tr.warning$(describe(before), describe(after))}</div>
        ),
        accent: true,
      });
      if (!confirmed) return;
    }
    await run(() =>
      item.type === "folder"
        ? updateFolder.mutate({ folderId: item.id, parent })
        : updateFile.mutate({ fileId: item.id, folder: Number(target) }),
    );
  };

  return {
    target,
    setTarget,
    targets,
    canMove: target !== current,
    pending: updateFolder.isPending || updateFile.isPending,
    move: () => void move(),
  };
}

/**
 * @returns A sentence describing who can see an item: the names of the class rooms,
 * or nobody, and if it is private.
 */
function describeVisibility(
  library: Library,
  visibility: FolderVisibility,
  tr: ReturnType<typeof useTranslation>,
): string {
  const names = visibility.classrooms.map(
    (id) => library.classrooms.find((classroom) => classroom.id === id)?.name ?? `#${id}`,
  );
  if (names.length === 0) return tr.nowhere;

  const list = names.join(", ");
  return visibility.private ? tr.privateIn$(list) : tr.visibleIn$(list);
}
