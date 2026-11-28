import React from "react";

import { Notif } from "@/components/Notification";
import { ClassroomReader, getFileUrl } from "@/service/calls/file";
import { downloadBlob } from "@/utils/download";
import { collectFolderFiles, TreeFolder, TreeIndex } from "@/utils/library";
import { makeZip } from "@/utils/zip";

import { useTranslation } from "./translation";

/**
 * Download a folder (with what the current user can see in it) as a ZIP file built in the browser.
 * All the content is loaded in memory: fine for teaching materials, not for huge folders.
 */
export function useFolderZip(index: TreeIndex, folder: TreeFolder, reader?: ClassroomReader) {
  const tr = useTranslation();
  const [pending, setPending] = React.useState(false);
  const entries = React.useMemo(() => collectFolderFiles(index, folder.id), [index, folder.id]);
  const download = async () => {
    setPending(true);
    try {
      const contents = await Promise.all(
        entries.map(async ({ path, file }) => ({
          name: path,
          content: await fetchBlob(getFileUrl(file.id, reader)),
        })),
      );
      const zip = await makeZip(contents, Math.floor(Date.now() / 1000));
      downloadBlob(zip, `${folder.name}.zip`);
    } catch (error) {
      console.error("Unable to build the ZIP file:", error);
      Notif.error(tr.failed$(folder.name));
    } finally {
      setPending(false);
    }
  };

  return {
    pending,
    count: entries.length,
    size: entries.reduce((total, { file }) => total + file.size, 0),
    download: () => void download(),
  };
}

/**
 * @returns The content of a URL.
 * @throws If the server answers with an error status.
 */
async function fetchBlob(url: string): Promise<Blob> {
  const response = await fetch(url, { credentials: "same-origin" });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);

  return response.blob();
}
