import { Theme, ViewOptionsMultiple } from "@tolokoban/ui";

import { AssignableFolder } from "@/utils/library";

import { Library } from "../../../hooks";
import { useFolderAssign } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./FolderAssign.module.css";

const $ = Theme.classNames;

export interface FolderAssignProps {
  className?: string;
  library: Library;
  folder: AssignableFolder;
}

/**
 * The class rooms a folder is assigned to (it is visible in them with all its descendants),
 * and those inherited from its parents.
 */
export function FolderAssign({ className, library, folder }: FolderAssignProps) {
  const tr = useTranslation();
  const assign = useFolderAssign(library, folder);

  return (
    <div className={$.join(className, Styles.folderAssign)}>
      {library.classrooms.length === 0 ? (
        <em>{tr.noClassroom}</em>
      ) : (
        <ViewOptionsMultiple<string> label={tr.label} value={assign.value} onChange={assign.change}>
          {library.classrooms.map((classroom) => (
            <div key={String(classroom.id)}>{classroom.name}</div>
          ))}
        </ViewOptionsMultiple>
      )}
      {assign.inherited.length > 0 && <p>{tr.inherited$(assign.inherited.join(", "))}</p>}
    </div>
  );
}
