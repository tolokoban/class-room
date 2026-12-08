/** @returns `true` if the browser can display a page in fullscreen. */
export function isFullscreenSupported(): boolean {
  return Boolean(document.fullscreenEnabled && document.documentElement.requestFullscreen);
}

/** @returns `true` if the page is currently in fullscreen. */
export function isFullscreen(): boolean {
  return document.fullscreenElement !== null;
}

/**
 * Ask the browser for fullscreen. It must be called in a click handler.
 * @param element The element to display in fullscreen (the whole page by default).
 * @returns `false` if the browser refused (or doesn't support it).
 */
export async function enterFullscreen(
  element: HTMLElement = document.documentElement,
): Promise<boolean> {
  if (!isFullscreenSupported()) return false;

  try {
    await element.requestFullscreen();
    return true;
  } catch (error) {
    console.error("Fullscreen refused:", error);
    return false;
  }
}

export async function exitFullscreen() {
  if (!isFullscreen()) return;

  try {
    await document.exitFullscreen();
  } catch (error) {
    console.error("Unable to leave fullscreen:", error);
  }
}
