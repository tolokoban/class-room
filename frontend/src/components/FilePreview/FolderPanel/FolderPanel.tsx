import { IconExport, Theme } from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";
import { useHumanSize } from "@/components/HumanSize";
import { UiButton } from "@/components/UiButton";
import { ClassroomReader } from "@/service/calls/file";
import { TreeFolder, TreeIndex } from "@/utils/library";

import { useFolderZip } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./FolderPanel.module.css";

const $ = Theme.classNames;

export interface FolderPanelProps {
  className?: string;
  index: TreeIndex;
  folder: TreeFolder;
  reader?: ClassroomReader;
}

/**
 * A selected folder: its name, what it contains, and a button to download it as a ZIP file.
 */
export function FolderPanel({ className, index, folder, reader }: FolderPanelProps) {
  const tr = useTranslation();
  const formatSize = useHumanSize();
  const zip = useFolderZip(index, folder, reader);

  return (
    <section className={$.join(className, Styles.folderPanel)}>
      <header>
        <FileIcon kind="folder-open" />
        <strong>{folder.name}</strong>
      </header>
      <div>
        {zip.count === 0 ? (
          <em>{tr.empty}</em>
        ) : (
          <p>{tr.content$(String(zip.count), formatSize(zip.size))}</p>
        )}
      </div>
      <footer>
        <UiButton
          icon={IconExport}
          enabled={zip.count > 0 && !zip.pending}
          waiting={zip.pending}
          onClick={zip.download}
        >
          {tr.download}
        </UiButton>
      </footer>
    </section>
  );
}
