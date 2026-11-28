import {
  TgdCameraPerspective,
  TgdContext,
  TgdControllerCameraOrbit,
  type TgdDataGlb,
  TgdFilterDeferredShading,
  TgdPainterClear,
  TgdPainterDeferredShading,
  TgdPainterFilter,
  TgdPainterState,
  TgdTextureCube,
  tgdCalcDegToRad,
  tgdEasingFunctionInOutSine,
  tgdEasingFunctionLinear,
} from "@tolokoban/tgd";

import { loadWheelLockGlb, SKYBOX_SIZE, SKYBOX_URLS } from "./PainterWheel/assets";
import { PainterWheel, type PainterWheelOptions } from "./PainterWheel";

const TURN_DURATION = 3;
/** Size of the space to show around the wheels (their radius is about 4.8). */
const SPACE_SIZE = 12;
/** Number of sectors of 30 degrees in a full turn of a wheel. */
const SECTORS_PER_TURN = 12;
/** Angle of a sector, in radians. */
const SECTOR_ANGLE = (2 * Math.PI) / SECTORS_PER_TURN;

/**
 * The 3D scene of the wheel lock: a camera looking at the Z axis,
 * that the student can orbit around the wheels.
 *
 * All the wheels share the same deferred shading (metallic reflections of the skybox
 * and cavity effect), so that they hide each other.
 * The GLB file is loaded asynchronously: nothing is painted until it is ready.
 */
export class WheelLockScene {
  private readonly context: TgdContext;
  private readonly orbit: TgdControllerCameraOrbit;
  private readonly skybox: TgdTextureCube;
  private shading: TgdFilterDeferredShading | null = null;
  /** Empty until the GLB file is loaded. Same order as the options given to the constructor. */
  wheels: PainterWheel[] = [];
  private deleted = false;

  constructor(
    canvas: HTMLCanvasElement,
    private readonly wheelsOptions: PainterWheelOptions[],
  ) {
    const camera = new TgdCameraPerspective({ near: 0.1, far: 100, transfo: { distance: 30 } });
    camera.fitSpaceAtTarget(SPACE_SIZE, SPACE_SIZE);
    const context = new TgdContext(canvas, { camera });
    this.context = context;
    this.skybox = TgdTextureCube.lazyLoad(context, { size: SKYBOX_SIZE, ...SKYBOX_URLS });
    context.add(new TgdPainterClear(context, { color: [0, 0, 0, 0], depth: 1 }));
    this.orbit = new TgdControllerCameraOrbit(context, {
      inertiaOrbit: 1000,
      geo: {
        lat: tgdCalcDegToRad(-30),
        lng: tgdCalcDegToRad(60),
        minLat: tgdCalcDegToRad(-60),
        maxLat: tgdCalcDegToRad(+60),
        minLng: tgdCalcDegToRad(-85),
        maxLng: tgdCalcDegToRad(+85),
      },
    });
    loadWheelLockGlb()
      .then(this.init)
      .catch((error: unknown) => console.error("Unable to load the wheel lock:", error));
  }

  /** Release the WebGL resources. The scene cannot be used anymore after this call. */
  delete() {
    this.deleted = true;
    this.orbit.detach();
    // Deletes the painters too: wheels, deferred shading and filter.
    this.context.delete();
    this.shading?.delete();
    this.skybox.delete();
  }

  /**
   * Animate the rotation of the red (front) wheel. A full turn lasts 1 second.
   * @param sectors Number of sectors of 30 degrees to rotate. Can be negative.
   * @param onEnd Called once the animation is over. Called immediately if the GLB file
   * is not loaded yet (the wheel does not exist) or if `sectors` is 0.
   * Never called if the scene is deleted during the animation.
   */
  rotateRedWheel(sectors: number, onEnd: () => void) {
    const [red] = this.wheels;
    if (!red || sectors === 0 || this.deleted) {
      onEnd();
      return;
    }

    const from = red.angle;
    const delta = sectors * SECTOR_ANGLE;
    this.context.animSchedule({
      name: "rotateRedWheel",
      duration: (TURN_DURATION * Math.abs(sectors)) / SECTORS_PER_TURN,
      easingFunction: tgdEasingFunctionLinear, // tgdEasingFunctionInOutSine,
      action: (alpha) => {
        red.angle = from + alpha * delta;
      },
      onEnd: () => {
        // Avoid rounding errors accumulating over many rotations.
        red.angle = from + delta;
        this.context.paint();
        onEnd();
      },
    });
  }

  /** Create the wheels and the deferred shading pipeline once the GLB file is loaded. */
  private readonly init = (data: TgdDataGlb) => {
    if (this.deleted) return;

    const { context } = this;
    const wheels = this.wheelsOptions.map((options) => new PainterWheel(context, data, options));
    this.wheels = wheels;
    const deferred = new TgdPainterDeferredShading(context, {
      meshes: wheels.map((wheel) => wheel.mesh),
    });
    const shading = new TgdFilterDeferredShading(context, {
      textureNormals: deferred.textureNormals,
      textureDepth: deferred.textureDepth,
      textureMetallicRoughnessSpecularBakedAO: deferred.textureMetallicRoughnessSpecularBakedAO,
      skyboxTexture: this.skybox,
      cavity: {},
    });
    this.shading = shading;
    context.add(
      // The wheels only update the transfos of their meshes: they must come first.
      ...wheels,
      new TgdPainterState(context, { depth: "less", cull: "off", children: [deferred] }),
      new TgdPainterState(context, {
        depth: "off",
        blend: "alpha",
        children: [
          new TgdPainterFilter(context, { texture: deferred.textureAlbedo, filters: [shading] }),
        ],
      }),
    );
    context.paint();
  };
}
