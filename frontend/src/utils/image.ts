/** Quality of the WebP images (between 0 and 1). */
const WEBP_QUALITY = 0.8;

/** Maximum width (in pixels) of the previews. Keep in sync with `PRESENTATION_PREVIEW_MAX_WIDTH`. */
const PREVIEW_MAX_WIDTH = 240;
/** Quality of the WebP previews (between 0 and 1). */
const PREVIEW_QUALITY = 0.5;

export interface ConvertToWebpOptions {
  /** Between 0 and 1. Default to 0.8. */
  quality?: number;
  /** The image is shrunk (keeping its ratio) to be at most this wide. It is never enlarged. */
  maxWidth?: number;
}

/**
 * Convert any image that the browser can display into WebP. Animations are lost.
 * Caveat: the browsers that can't encode WebP (Safari) give a PNG instead.
 * @throws If the file is not an image, or if it is too large for the browser.
 */
export async function convertToWebp(
  file: Blob,
  { quality = WEBP_QUALITY, maxWidth = Infinity }: ConvertToWebpOptions = {},
): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, maxWidth / image.naturalWidth);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", quality),
    );
    if (!blob) throw new Error("Unable to convert this image!");

    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Create a small preview of an image: WebP, at most 240 pixels wide, with a quality of 50%.
 * It is displayed while the image itself is loading.
 * @returns `undefined` if the browser can't encode WebP (Safari) or can't read the image:
 * there is then no preview, the image itself is used.
 */
export async function createWebpPreview(file: Blob): Promise<Blob | undefined> {
  try {
    const preview = await convertToWebp(file, {
      quality: PREVIEW_QUALITY,
      maxWidth: PREVIEW_MAX_WIDTH,
    });
    return preview.type === "image/webp" ? preview : undefined;
  } catch {
    return undefined;
  }
}
