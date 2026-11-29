import {
  type TgdContext,
  type TgdMeshWithTextures,
  TgdColor,
  TgdMaterialFlat,
  TgdTexture2D,
  tgdCanvasCreateFill,
} from "@tolokoban/tgd";

/** Color of the gold. */
const GOLD_COLOR = "#ffc356";
/**
 * Material parameters, read by `TgdPainterDeferredShading`:
 * metallic in the RED channel, roughness in the GREEN channel.
 */
const GOLD_METALLIC_ROUGHNESS = "rgb(255, 64, 0)";

/**
 * Polished gold metal, shared by the needle and the bar.
 * Give `material` and `textures` to each mesh: textures are not inherited by child meshes.
 */
export class GoldMaterial {
  readonly material = new TgdMaterialFlat({
    color: TgdColor.fromString(GOLD_COLOR).toArrayNumber4(),
  });
  readonly textures: TgdMeshWithTextures["textures"];

  private readonly texture: TgdTexture2D;

  constructor(context: TgdContext) {
    this.texture = new TgdTexture2D(context).loadBitmap(
      tgdCanvasCreateFill(1, 1, GOLD_METALLIC_ROUGHNESS),
    );
    this.textures = {
      metallic: this.texture,
      metallicChannel: "r",
      roughness: this.texture,
      roughnessChannel: "g",
    };
  }

  /** Release the texture. The meshes using this material cannot be painted anymore. */
  delete() {
    this.texture.delete();
  }
}
