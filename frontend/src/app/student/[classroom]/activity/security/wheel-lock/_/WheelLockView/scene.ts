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
import {
  computeFreeSteps,
  computeProgress,
  type MechanismWheel,
  mod,
  SECTORS_PER_TURN,
} from "./mechanism";
import { PainterWheel, type PainterWheelOptions } from "./PainterWheel";

const TURN_DURATION = 3;
/** Size of the space to show around the wheels (their radius is about 4.8). */
const SPACE_SIZE = 12;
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
  /** Integer rotation (from 0 to 11 sectors) and pins of each wheel, same order as `wheels`. */
  private readonly mechanism: MechanismWheel[];
  private deleted = false;

  constructor(
    canvas: HTMLCanvasElement,
    private readonly wheelsOptions: PainterWheelOptions[],
  ) {
    this.mechanism = wheelsOptions.map(({ pin }) => ({ sector: 0, pin }));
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
   * Animate the rotation of the red (front) wheel.
   * When the back pin of a wheel touches the front pin of the next one, it pushes it:
   * the red wheel can push the green one, which can push the blue one.
   * @param sectors Number of sectors of 30 degrees to rotate. Can be negative.
   * @param onEnd Called once the animation is over. Called immediately if the GLB file
   * is not loaded yet (the wheels do not exist) or if `sectors` is 0.
   * Never called if the scene is deleted during the animation.
   * @param turnDuration Duration of a full turn of the red wheel, in seconds.
   */
  rotateRedWheel(sectors: number, onEnd: () => void, turnDuration = TURN_DURATION) {
    const { wheels, mechanism } = this;
    if (wheels.length === 0 || sectors === 0 || this.deleted) {
      onEnd();
      return;
    }

    const direction = sectors > 0 ? 1 : -1;
    const steps = Math.abs(sectors);
    const freeSteps = computeFreeSteps(mechanism, direction);
    const from = mechanism.map(({ sector }) => sector);
    const update = (progress: number[]) => {
      wheels.forEach((wheel, index) => {
        wheel.angle = (from[index] + direction * progress[index]) * SECTOR_ANGLE;
      });
    };
    this.context.animSchedule({
      name: "rotateRedWheel",
      duration: (turnDuration * steps) / SECTORS_PER_TURN,
      easingFunction: tgdEasingFunctionLinear, // tgdEasingFunctionInOutSine,
      action: (alpha) => update(computeProgress(alpha * steps, freeSteps)),
      onEnd: () => {
        // Integer sectors: no rounding errors accumulating over many rotations.
        const progress = computeProgress(steps, freeSteps);
        mechanism.forEach((wheel, index) => {
          wheel.sector = mod(from[index] + direction * progress[index], SECTORS_PER_TURN);
          wheels[index].angle = wheel.sector * SECTOR_ANGLE;
        });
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
