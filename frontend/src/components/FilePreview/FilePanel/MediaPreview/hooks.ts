import React from "react";

/**
 * Load a PDF and give a `blob:` URL for it.
 * The server sends the files with `Content-Security-Policy: sandbox`, and the browsers
 * refuse to display a sandboxed PDF in an `<iframe>`: the blob URL has no such header.
 * @returns `undefined` while loading (or if `enabled` is `false`).
 */
export function usePdfUrl(url: string, enabled: boolean): string | undefined {
  const [blobUrl, setBlobUrl] = React.useState<string | undefined>(undefined);
  React.useEffect(() => {
    if (!enabled) return;

    let objectUrl: string | undefined;
    const controller = new AbortController();
    fetch(url, { credentials: "same-origin", signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.blob();
      })
      .then((blob) => {
        objectUrl = URL.createObjectURL(new Blob([blob], { type: "application/pdf" }));
        setBlobUrl(objectUrl);
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) console.error("Unable to load the PDF:", error);
      });
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [url, enabled]);

  return blobUrl;
}
