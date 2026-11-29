import {
  type ArrayNumber3,
  type TgdContext,
  type TgdDataGlb,
  type TgdMeshWithTextures,
  TgdMaterialFlatTexture,
  TgdPainter,
  TgdTexture2D,
  TgdTransfo,
} from "@tolokoban/tgd";

import type { GoldMaterial } from "../gold";

export interface PainterDialOptions {
  /** Center of the dial and of the needle. */
  position: ArrayNumber3;
  /** Color texture of the dial (rasterized `dial.svg`, see `loadDialCanvas()`). */
  texture: HTMLCanvasElement;
  /** Material of the needle, shared with the bar. It is not deleted with this painter. */
  gold: GoldMaterial;
}

/**
 * The meshes "dial" and "needle" of `wheel-lock.glb`.
 *
 * The dial uses `dial.svg` as color, and as roughness and metallic (RED channel):
 * the white marks are rough brushed metal, the black background is a glossy lacquer.
 * The needle is a static gold metal (see `GoldMaterial`).
 *
 * This painter paints nothing by itself: at each frame, it gives to the dial
 * the rotation `angle`. `meshes` must be given to a `TgdPainterDeferredShading` painted after it.
 */
export class PainterDial extends TgdPainter {
  /** Rotation of the dial around the Z axis, in radians. */
  public angle = 0;
  /** The dial (rotating) and the needle (static). */
  readonly meshes: TgdMeshWithTextures[];

  private readonly dial: TgdMeshWithTextures;
  private readonly textureDial: TgdTexture2D;

  /**
   * @param data Parsed `wheel-lock.glb`, see `loadWheelLockAssets()`.
   */
  constructor(
    context: TgdContext,
    data: TgdDataGlb,
    { position, texture, gold }: PainterDialOptions,
  ) {
    super("PainterDial");
    this.textureDial = new TgdTexture2D(context).loadBitmap(texture);
    this.dial = {
      geometry: data.makeGeometry({ meshIndex: "dial" }),
      material: new TgdMaterialFlatTexture({ texture: this.textureDial }),
      transfo: new TgdTransfo().setPosition(position),
      visible: true,
      textures: {
        metallic: this.textureDial,
        metallicChannel: "r",
        roughness: this.textureDial,
        roughnessChannel: "r",
      },
    };
    const needle: TgdMeshWithTextures = {
      geometry: data.makeGeometry({ meshIndex: "needle" }),
      material: gold.material,
      transfo: new TgdTransfo().setPosition(position),
      visible: true,
      textures: gold.textures,
    };
    this.meshes = [this.dial, needle];
  }

  /** The geometries are released by the `TgdPainterDeferredShading` that holds `meshes`. */
  delete(): void {
    this.textureDial.delete();
  }

  paint(): void {
    this.dial.transfo.setEulerRotation(0, 0, (this.angle * 180) / Math.PI);
  }
}
