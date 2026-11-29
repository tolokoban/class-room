import {
  type TgdDataGlb,
  tgdCanvasCreate,
  tgdCanvasCreateFill,
  tgdLoadGlb,
  tgdLoadImage,
} from "@tolokoban/tgd";

import DIAL_URL from "../../dial.svg";
import GLB_URL from "../../wheel-lock.glb";
import NEG_X from "../../skybox/negX.webp";
import NEG_Y from "../../skybox/negY.webp";
import NEG_Z from "../../skybox/negZ.webp";
import POS_X from "../../skybox/posX.webp";
import POS_Y from "../../skybox/posY.webp";
import POS_Z from "../../skybox/posZ.webp";

/** Width and height, in pixels, of each face of the skybox. */
export const SKYBOX_SIZE = 512;
/** Width and height, in pixels, of the texture of the dial. */
const DIAL_SIZE = 1024;

export const SKYBOX_URLS = {
  posX: POS_X,
  posY: POS_Y,
  posZ: POS_Z,
  negX: NEG_X,
  negY: NEG_Y,
  negZ: NEG_Z,
};

let promiseGlb: Promise<TgdDataGlb> | null = null;

/**
 * Load and parse `wheel-lock.glb` (meshes "wheel", "pin", "dial" and "needle").
 * The file is loaded only once, and the result is shared by all the callers.
 * If loading fails, the next call will try again.
 */
export function loadWheelLockGlb(): Promise<TgdDataGlb> {
  if (!promiseGlb) {
    promiseGlb = tgdLoadGlb(GLB_URL).then((data) => {
      if (!data) {
        promiseGlb = null;
        throw new Error(`Unable to load ${GLB_URL}`);
      }
      return data;
    });
  }
  return promiseGlb;
}

/**
 * Rasterize `dial.svg` in a square canvas of `DIAL_SIZE` pixels.
 * The SVG file has a `viewBox` but no `width`/`height`: its natural size is not reliable
 * across browsers, so we force the size of the canvas.
 * @returns `null` if the image cannot be loaded.
 */
export async function loadDialCanvas(): Promise<HTMLCanvasElement | null> {
  const img = await tgdLoadImage(DIAL_URL);
  if (!img) return null;

  const canvas = tgdCanvasCreate(DIAL_SIZE, DIAL_SIZE);
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0, DIAL_SIZE, DIAL_SIZE);
  return canvas;
}

export interface WheelLockAssets {
  /** Parsed `wheel-lock.glb`. */
  data: TgdDataGlb;
  /** Rasterized `dial.svg`. A 1x1 black canvas if it cannot be loaded. */
  dial: HTMLCanvasElement;
}

/**
 * Load the GLB file and the texture of the dial in parallel.
 * The 3D objects must only be created once both are ready: a texture that is still loading
 * is transparent, and the dial would be invisible on the first paint.
 * Rejects if the GLB file cannot be loaded, but not if the dial texture fails.
 */
export async function loadWheelLockAssets(): Promise<WheelLockAssets> {
  const [data, dial] = await Promise.all([loadWheelLockGlb(), loadDialCanvas()]);
  return { data, dial: dial ?? tgdCanvasCreateFill(1, 1, "#000") };
}
