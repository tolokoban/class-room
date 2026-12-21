import { IconBack, ViewSpinner } from "@tolokoban/ui";

import { FileExplorer } from "@/components/FileExplorer";
import { FilePreview } from "@/components/FilePreview";
import { UiButton } from "@/components/UiButton";

import { useClassroomFiles } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./page.module.css";

/**
 * The files of the class room, in read-only mode: the folders assigned to it by the teacher.
 * The teacher also sees the private folders.
 */
export default function Page() {
  const tr = useTranslation();
  const files = useClassroomFiles();

  return (
    <div className={Styles.page}>
      <section>
        <header>
          <UiButton variant="text" icon={IconBack} onClick={() => globalThis.history.back()}>
            {tr.back}
          </UiButton>
          <span>{tr.title}</span>
        </header>
        <div>
          {files.isLoading && <ViewSpinner />}
          {files.error && <p className={Styles.error}>{files.error.message}</p>}
          {files.index?.folders.size === 0 && <em>{tr.empty}</em>}
          {files.index && (
            <FileExplorer
              index={files.index}
              selection={files.selection}
              onSelect={files.setSelection}
            />
          )}
        </div>
      </section>
      {files.index && (
        <FilePreview index={files.index} selection={files.selection} reader={files.reader} />
      )}
    </div>
  );
}
