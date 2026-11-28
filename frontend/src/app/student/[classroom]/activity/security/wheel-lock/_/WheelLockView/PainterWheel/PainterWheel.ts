import {
  type ArrayNumber3,
  type TgdContext,
  type TgdDataGlb,
  type TgdMeshWithTextures,
  TgdColor,
  TgdMaterialFlat,
  TgdPainter,
  TgdTexture2D,
  TgdTransfo,
  tgdCanvasCreateFill,
} from "@tolokoban/tgd";

/**
 * Material parameters, read by `TgdPainterDeferredShading`:
 * metallic in the RED channel, roughness in the GREEN channel.
 */
const METALLIC_ROUGHNESS = "rgb(255, 77, 0)";
/** Angle between two consecutive positions of a pin, in degrees. */
const PIN_STEP = 30;
/**
 * The pin mesh is on the front face (Z from 0.5 to 1.5):
 * this translation along Z moves it on the back face.
 */
const BACK_PIN_OFFSET_Z = -2;

export interface PainterWheelOptions {
  /** CSS color of the wheel and its pins. */
  color: string;
  /** Position of the center of the wheel. Default to the origin. */
  position?: ArrayNumber3;
  pin?: {
    /** Integer from 0 to 10. No pin on the front face if undefined. */
    front?: number;
    /** Integer from 0 to 10. No pin on the back face if undefined. */
    back?: number;
  };
}

/**
 * The mesh "wheel" of `wheel-lock.glb`, with zero, one or two "pin" meshes as children.
 *
 * This painter paints nothing by itself: at each frame, it updates the transfo of `mesh`
 * from `angle`. `mesh` must be given to a `TgdPainterDeferredShading` painted after it,
 * so that all the wheels of the scene share the same deferred shading and hide each other.
 */
export class PainterWheel extends TgdPainter {
  /** Rotation of the wheel around the Z axis, in radians. */
  public angle: number = 0;
  readonly mesh: TgdMeshWithTextures;

  private readonly textureMaterial: TgdTexture2D;

  /**
   * @param data Parsed `wheel-lock.glb`, see `loadWheelLockGlb()`.
   */
  constructor(context: TgdContext, data: TgdDataGlb, options: PainterWheelOptions) {
    super("PainterWheel");
    this.textureMaterial = new TgdTexture2D(context).loadBitmap(
      tgdCanvasCreateFill(1, 1, METALLIC_ROUGHNESS),
    );
    const { front, back } = options.pin ?? {};
    const children: TgdMeshWithTextures[] = [];
    if (front !== undefined) children.push(this.makePin(data, front, "front"));
    if (back !== undefined) children.push(this.makePin(data, back, "back"));
    this.mesh = {
      geometry: data.makeGeometry({ meshIndex: "wheel" }),
      material: new TgdMaterialFlat({
        color: TgdColor.fromString(options.color).toArrayNumber4(),
      }),
      transfo: new TgdTransfo().setPosition(options.position ?? [0, 0, 0]),
      visible: true,
      textures: this.makeTextures(),
      children,
    };
  }

  /** The geometries are released by the `TgdPainterDeferredShading` that holds `mesh`. */
  delete(): void {
    this.textureMaterial.delete();
  }

  paint(): void {
    this.mesh.transfo.setEulerRotation(0, 0, (this.angle * 180) / Math.PI);
  }

  /**
   * @param position Integer from 0 to 10: the pin is rotated of `30 * (position + 1)` degrees.
   * @param side `"front"` or `"back"`. The back pin is translated along Z
   * instead of being mirrored, because a negative scale would invert its normals.
   */
  private makePin(data: TgdDataGlb, position: number, side: "front" | "back"): TgdMeshWithTextures {
    const transfo = new TgdTransfo()
      .setPosition(0, 0, side === "back" ? BACK_PIN_OFFSET_Z : 0)
      .setEulerRotation(0, 0, PIN_STEP * (position + 1));
    return {
      geometry: data.makeGeometry({ meshIndex: "pin" }),
      transfo,
      visible: true,
      // Textures are not inherited from the parent mesh, unlike the material.
      textures: this.makeTextures(),
    };
  }

  private makeTextures(): TgdMeshWithTextures["textures"] {
    const texture = this.textureMaterial;
    return {
      metallic: texture,
      metallicChannel: "r",
      roughness: texture,
      roughnessChannel: "g",
    };
  }
}
