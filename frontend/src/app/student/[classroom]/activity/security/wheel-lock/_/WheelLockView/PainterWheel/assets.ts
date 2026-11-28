import { type TgdDataGlb, tgdLoadGlb } from "@tolokoban/tgd";

import GLB_URL from "../../wheel-lock.glb";
import NEG_X from "../../skybox/negX.webp";
import NEG_Y from "../../skybox/negY.webp";
import NEG_Z from "../../skybox/negZ.webp";
import POS_X from "../../skybox/posX.webp";
import POS_Y from "../../skybox/posY.webp";
import POS_Z from "../../skybox/posZ.webp";

/** Width and height, in pixels, of each face of the skybox. */
export const SKYBOX_SIZE = 512;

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
 * Load and parse `wheel-lock.glb` (meshes "wheel" and "pin").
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
