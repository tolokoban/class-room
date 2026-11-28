import React from "react";

import { Notif } from "@/components/Notification";
import { ClassroomReader, getFileUrl } from "@/service/calls/file";
import { downloadUrl } from "@/utils/download";
import {
  FileKind,
  getFileKind,
  isTextKind,
  TEXT_PREVIEW_MAX_SIZE,
  TreeFile,
} from "@/utils/library";

import { useTranslation } from "./translation";

const MEDIA_KINDS: FileKind[] = ["pdf", "image", "video", "audio"];

/**
 * What the panel of a file shows: its text (loaded if it is a text smaller than
 * `TEXT_PREVIEW_MAX_SIZE`), a media preview, or only a download button.
 */
export function useFilePanel(file: TreeFile, reader?: ClassroomReader) {
  const tr = useTranslation();
  const kind = getFileKind(file.name, file.mime);
  const url = getFileUrl(file.id, reader);
  const isText = isTextKind(kind) && file.size < TEXT_PREVIEW_MAX_SIZE;
  const { text, loading, error } = useFileText(url, isText);
  const copy = () => {
    if (text === undefined) return;

    navigator.clipboard.writeText(text).then(
      () => Notif.info(tr.copied),
      () => Notif.error(tr.copyError),
    );
  };

  return {
    kind,
    url,
    text,
    loading,
    error,
    media: MEDIA_KINDS.includes(kind),
    downloadOnly: !isText && !MEDIA_KINDS.includes(kind),
    copy,
    download: () => downloadUrl(url, file.name),
  };
}

/**
 * Load the content of a URL as a text, if `enabled`.
 * The request is aborted if the component is unmounted before the end.
 */
function useFileText(url: string, enabled: boolean) {
  const [text, setText] = React.useState<string | undefined>(undefined);
  const [loading, setLoading] = React.useState(enabled);
  const [error, setError] = React.useState(false);
  React.useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();
    setLoading(true);
    fetch(url, { credentials: "same-origin", signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })
      .then((value) => setText(value))
      .catch((reason: unknown) => {
        if (controller.signal.aborted) return;

        console.error("Unable to load the file:", reason);
        setError(true);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [url, enabled]);

  return { text, loading, error };
}
