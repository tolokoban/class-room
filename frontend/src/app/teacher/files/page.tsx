import { ViewSpinner } from "@tolokoban/ui";

import { TeacherOnly } from "@/components/TeacherOnly";
import { isTeacher, State } from "@/state";

import { FileEditor } from "./_/FileEditor";
import { FolderEditor } from "./_/FolderEditor";
import { LibraryExplorer } from "./_/LibraryExplorer";
import { useLibrary } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./page.module.css";

/**
 * The file library of the teacher: folders and files, shared between all their class rooms.
 */
export default function Page() {
  const tr = useTranslation();
  const user = State.user.useValue();
  const { isLoading, error, library } = useLibrary();
  if (!isTeacher(user)) return <TeacherOnly />;

  const selection = library?.selection;
  return (
    <div className={Styles.page}>
      {isLoading && <ViewSpinner />}
      {error && <p className={Styles.error}>{error.message}</p>}
      {library && <LibraryExplorer library={library} />}
      {library && (
        <div>
          {selection?.type === "folder" && (
            <FolderEditor library={library} folderId={selection.id} />
          )}
          {selection?.type === "file" && <FileEditor library={library} fileId={selection.id} />}
          {!selection && <p className={Styles.hint}>{tr.hint}</p>}
        </div>
      )}
    </div>
  );
}
