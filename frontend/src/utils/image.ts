/** Quality of the WebP images (between 0 and 1). */
const WEBP_QUALITY = 0.8;

/**
 * Convert any image that the browser can display into WebP. Animations are lost.
 * Caveat: the browsers that can't encode WebP (Safari) give a PNG instead.
 * @throws If the file is not an image, or if it is too large for the browser.
 */
export async function convertToWebp(file: Blob): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", WEBP_QUALITY),
    );
    if (!blob) throw new Error("Unable to convert this image!");

    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}
