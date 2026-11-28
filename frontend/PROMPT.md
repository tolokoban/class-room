I want a new activity in `frontend/src/app/student/[classroom]/activity/security/wheel-lock`.
This will display a 3D scene made with the library `@tolokoban/tgd`.
I want a Painter called `PainterWheel` that will look like this:

```ts
export interface PainterWheelOptions {
    color: string
    pin?: {
        // Integer from 0 to 10.
        front: number
        // Integer from 0 to 10.
        back: number
    }
}

export class PainterWheel extends TgdPainter {
    public angle: number = 0

    constructor(private readonly context: TgdContext, options: PainterWheelOptions) {

    }
}
```

The activity must load this a GLB file: `frontend/src/app/student/[classroom]/activity/security/wheel-lock/wheel-lock.glb`. This file has two meshes: "wheel" and "pin".
`PainterWheel` must always paint the mesh "wheel".
We must also paint zero, one ot two "pin" meshes depending on the options. If `PainterWheelOptions.pin` is not defined, we paint no "pin".
If `TgdFilterDeferredShading.pin.front` is defined, we paint a "pin" and rotate it of `30 * (TgdFilterDeferredShading.pin.front + 1)` degrees.
If `TgdFilterDeferredShading.pin.back` is defined, we paint a "pin" and scale it by (+1, +1, -1) and rotate it of `30 * (TgdFilterDeferredShading.pin.back + 1)` degrees.
If we have "pin" meshes, then must be child of "wheel".
And "wheel" must rotate around Z axis about `PainterWheel.angle` radians.

The camera should look at the Z axis, with a slight angle to let us see also the side of the "wheel". We need to use a `TgdControllerCameraOrbit` with option:

```ts
geo: {
    lat: tgdCalcDegToRad(-30),
    lng: tgdCalcDegToRad(10),
    minLat: tgdCalcDegToRad(-60),
    maxLat: tgdCalcDegToRad(+60),
    minLng: tgdCalcDegToRad(-45),
    maxLng: tgdCalcDegToRad(+45),
}
```

You must use `TgdFilterDeferredShading` with a metallic texture for the meshes and cavities effect. Use the 6 images in `frontend/src/app/student/[classroom]/activity/security/wheel-lock/skybox` to use as a skybox for metellic effects.

The activity caption is "Coffre fort à cadran rotatif", in french.
