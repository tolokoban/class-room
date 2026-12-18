import { domToCanvas } from "modern-screenshot";

/** Size of the exported images, in pixels. Keep in sync with `SlideExporter.module.css`. */
export const EXPORT_WIDTH = 1920;
export const EXPORT_HEIGHT = 1080;

/**
 * Wait until a slide can be captured: fonts and images loaded (backgrounds included),
 * and the font fitted by `ViewSlide` after the last loaded image.
 * Caveat: an image that fails to load is not waited for: it is missing from the capture.
 */
export async function waitUntilReady(element: HTMLElement): Promise<void> {
  await document.fonts.ready;
  const images = [...element.querySelectorAll("img")].map((image) =>
    image.complete ? Promise.resolve() : waitForLoad(image),
  );
  const backgrounds = [element, ...element.querySelectorAll("*")]
    .flatMap((child) => getBackgroundUrls(child))
    .map((url) => {
      const image = new Image();
      image.src = url;
      return waitForLoad(image);
    });
  await Promise.all([...images, ...backgrounds]);
  // `ViewSlide` fits its font on the event "load" and in a `ResizeObserver`.
  await nextFrame();
  await nextFrame();
}

/**
 * Draw an element of `EXPORT_WIDTH` × `EXPORT_HEIGHT` pixels in an image.
 * @param type `image/webp` or `image/jpeg`. Caveat: a browser that can't encode the type
 * returns a PNG (Safari, for WEBP): check the type of the blob.
 * @param quality From 0 to 1.
 */
export async function captureSlide(
  element: HTMLElement,
  type: string,
  quality: number,
): Promise<Blob> {
  const canvas = await domToCanvas(element, {
    width: EXPORT_WIDTH,
    height: EXPORT_HEIGHT,
    scale: 1,
  });
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error(`Unable to encode the slide in ${type}`))),
      type,
      quality,
    ),
  );
}

/** @returns The URLs of the images of the CSS background of an element. */
function getBackgroundUrls(element: Element): string[] {
  const { backgroundImage } = getComputedStyle(element);
  return [...backgroundImage.matchAll(/url\("([^"]+)"\)/g)].map(([, url]) => url);
}

/** Resolved when the image is loaded, or has failed to load. */
function waitForLoad(image: HTMLImageElement): Promise<void> {
  return new Promise((resolve) => {
    image.addEventListener("load", () => resolve(), { once: true });
    image.addEventListener("error", () => resolve(), { once: true });
  });
}

function nextFrame(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}
