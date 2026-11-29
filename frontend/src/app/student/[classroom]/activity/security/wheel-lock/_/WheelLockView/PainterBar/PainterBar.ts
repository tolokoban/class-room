import { type TgdDataGlb, type TgdMeshWithTextures, TgdPainter, TgdVec3 } from "@tolokoban/tgd";

import type { GoldMaterial } from "../gold";

/**
 * The mesh "bar" of `wheel-lock.glb`, in gold: the bolt that the wheels release
 * when the right combination is set. It goes through the three wheels.
 *
 * This painter paints nothing by itself: at each frame, it moves the bar of `offsetY`
 * along the Y axis, from the position given in the GLB file.
 * `mesh` must be given to a `TgdPainterDeferredShading` painted after it.
 */
export class PainterBar extends TgdPainter {
  /** Translation along the Y axis, from the position of the node "bar" in the GLB file. */
  public offsetY = 0;
  readonly mesh: TgdMeshWithTextures;

  private readonly basePosition: TgdVec3;

  /**
   * @param data Parsed `wheel-lock.glb`, see `loadWheelLockAssets()`.
   * The translation and scale of the node "bar" are kept.
   * @param gold Material shared with the needle. It is not deleted with this painter.
   */
  constructor(data: TgdDataGlb, gold: GoldMaterial) {
    super("PainterBar");
    const transfo = data.createTransfoFromNode(data.getNodeByNameOrThrow("bar"));
    this.basePosition = new TgdVec3(transfo.position);
    this.mesh = {
      geometry: data.makeGeometry({ meshIndex: "bar" }),
      material: gold.material,
      transfo,
      visible: true,
      textures: gold.textures,
    };
  }

  /** The geometry is released by the `TgdPainterDeferredShading` that holds `mesh`. */
  delete(): void {}

  paint(): void {
    const [x, y, z] = this.basePosition;
    this.mesh.transfo.setPosition(x, y + this.offsetY, z);
  }
}
