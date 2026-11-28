/**
 * Make the browser download a URL under a given name (the URL must be on the same origin,
 * or be a `blob:` URL, otherwise the browser ignores the name and may open it in a tab).
 */
export function downloadUrl(url: string, name: string) {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

/**
 * Make the browser download a blob under a given name.
 * The temporary URL is revoked a minute later (the download must have started by then).
 */
export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  downloadUrl(url, name);
  globalThis.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
