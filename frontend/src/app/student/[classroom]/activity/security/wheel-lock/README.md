# Wheel lock activity: modifying the code

The student sees a 3D model of a safe's combination lock: three metallic wheels (red, green
and blue, from front to back) and a dial with a needle in front of them.
Floating buttons rotate the **red wheel** by one sector (30°) or by a full turn (12 sectors).
Wheels are linked by **pins**: when the back pin of a wheel touches the front pin of the wheel
behind it, it pushes it. So the red wheel can drive the green one, which can drive the blue one.
The pins are random each time the page is mounted.

The 3D rendering uses [`@tolokoban/tgd`](https://www.npmjs.com/package/@tolokoban/tgd) (WebGL2).

## Files

```
wheel-lock/
├── page.tsx                 # The route: a header and the <WheelLockView />
├── info.fr.md               # Title (and description) shown in the list of activities
├── wheel-lock.blend         # Blender source of the 3D model (not bundled)
└── _/
    ├── wheel-lock.glb       # 3D model exported from the .blend file
    ├── dial.svg             # Texture of the dial (graduations and numbers)
    ├── skybox/              # 6 faces of the cube map, for metallic reflections
    ├── translation/         # Messages of the page, in fr/en/de/it
    └── WheelLockView/
        ├── WheelLockView.tsx  # Canvas + 4 floating rotation buttons
        ├── hooks.ts           # Creates/deletes the scene, handles the buttons
        ├── scene.ts           # WheelLockScene: camera, painters, animation
        ├── mechanism.ts       # Pure logic of the pins (unit tested)
        ├── wheels.ts          # Colors, positions and random pins of the wheels
        ├── PainterWheel/      # A wheel and its pins + loading of the assets
        ├── gold.ts            # Gold material shared by the needle and the bar
        ├── PainterBar/        # The gold bar (bolt) going through the wheels
        ├── PainterDial/       # The dial (turns with the red wheel) and the needle
        └── SuccessMessage/    # Message "Bravo !", once the safe is open
```

## Where to change what

| I want to…                                     | Edit                                                                                                                            |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Change the title in the list of activities     | `info.fr.md` (first `# ` line), then run `npm run activities` in `frontend/`                                                    |
| Change the title of the page                   | `_/translation/translation.{fr,en,de,it}.ts`                                                                                    |
| Change the colors, positions or number of pins | `makeRandomWheels()` in `_/WheelLockView/wheels.ts`                                                                             |
| Change how the pins push each other            | `_/WheelLockView/mechanism.ts` (and its test `mechanism.test.ts`)                                                               |
| Change the speed of the rotation               | `TURN_DURATION` in `scene.ts` (seconds for a full turn)                                                                         |
| Change the camera, its limits or the zoom      | Constructor of `WheelLockScene` in `scene.ts` (`SPACE_SIZE`, `geo` of the orbit)                                                |
| Change the buttons                             | `WheelLockView.tsx` (the number given to `handleRotate()` is a count of sectors)                                                |
| Change the metal look of the wheels            | `METALLIC_ROUGHNESS` in `PainterWheel.ts`                                                                                       |
| Change the dial or the needle                  | `PainterDial.ts`, `dial.svg`, and `DIAL_OFFSET_Z` in `scene.ts`                                                                 |
| Change the gold of the needle and the bar      | `gold.ts`                                                                                                                       |
| Change the animation at the start              | `useInitialRotation()` in `hooks.ts` (`UNLOCKED_BAR_OFFSET_Y`, `BAR_DURATION`) and the number of sectors in `WheelLockView.tsx` |
| Change the winning condition                   | `WheelLockScene.solved` in `scene.ts` (all the wheels at sector 0)                                                              |
| Change what happens when the safe is open      | `useRotationButtons()` in `hooks.ts`, and `SuccessMessage/`                                                                     |

## The mechanism

All the logic lives in `mechanism.ts`, without any 3D code, so it can be unit tested:

- A turn is split into `SECTORS_PER_TURN = 12` sectors of 30°.
  The rotation of each wheel is stored as an **integer** number of sectors (`MechanismWheel.sector`).
  The angles shown on screen come from it, so rounding errors cannot build up.
- A pin is an integer from 0 to 10. It sits at sector `wheel.sector + pin + 1`.
- `computeFreeSteps()` returns, for each pair of neighbour wheels, how many sectors the front
  wheel can turn before it starts pushing the back one.
- `computeProgress()` uses these values to turn the progress of the red wheel into the progress
  of every wheel. `WheelLockScene.rotateRedWheel()` calls it at each frame of the animation.

> ⚠️ Two facing pins must never be in the same sector (they would overlap).
> `makeRandomWheels()` makes sure of it: `red.back !== green.front` and `green.back !== blue.front`.
> Keep this rule if you change how the pins are picked.

Run the tests with `npx vitest run "src/app/student/[classroom]/activity/security/wheel-lock"`
from `frontend/`.

## The 3D rendering

`WheelLockScene` (`scene.ts`) owns the `TgdContext`. Once the GLB file is loaded, `init()` creates:

1. one `PainterWheel` per wheel, one `PainterDial` and one `PainterBar`. They **paint nothing**: at each frame,
   they only update the transfos of their meshes from their `angle` property (in radians).
   That is why they are added **before** the shading painters;
2. a single `TgdPainterDeferredShading` that renders **all** the meshes (wheels, pins, dial and
   needle) into textures (albedo, normals, depth, metallic/roughness). Since they share the same
   depth buffer, they hide each other correctly;
3. a `TgdFilterDeferredShading` that computes the final image: PBR lighting with reflections of
   the skybox, and a cavity effect.

To add a new object to the scene, follow the same pattern: a painter that exposes its meshes,
added to the `meshes` of the deferred shading and to `context.add(...)` before it.

### Materials

The deferred shading reads the material parameters from textures (`textures` field of each mesh):
**metallic** and **roughness** (and optionally specular and baked AO), each one in a channel you
choose (`metallicChannel`, `roughnessChannel`). Values are between 0 and 1.

- A uniform material uses a 1×1 texture filled with a CSS color, for instance
  `rgb(255, 77, 0)` gives metallic = 1 (red channel) and roughness ≈ 0.3 (green channel).
- The dial reads both values in the red channel of `dial.svg`: the white marks are rough metal,
  the black background is glossy and non metallic.
- ⚠️ A metallic surface takes its reflections' color from its albedo: a **black metallic** surface
  looks completely black, without any reflection.
- Textures are **not** inherited by child meshes (unlike the material): give them to each mesh.

### The 3D model

The meshes are read by name from `_/wheel-lock.glb` with `data.makeGeometry({ meshIndex: "<name>" })`:

| Mesh     | Used by        | Notes                                                                         |
| -------- | -------------- | ----------------------------------------------------------------------------- |
| `wheel`  | `PainterWheel` | Centered at the origin, axis Z, radius ≈ 4.8                                  |
| `pin`    | `PainterWheel` | Modeled on the front face; translated by `BACK_PIN_OFFSET_Z` for the back one |
| `dial`   | `PainterDial`  | Needs UV coordinates for `dial.svg`                                           |
| `needle` | `PainterDial`  | Does not rotate                                                               |
| `bar`    | `PainterBar`   | Translation and scale of its node are kept; moved along Y by `offsetY`        |

To change the model, edit `wheel-lock.blend` in Blender and export it as glTF binary to
`_/wheel-lock.glb`. Keep the **mesh names** and the UV coordinates of the dial.
The current file uses Draco compression (`KHR_draco_mesh_compression`).
Geometry offsets that are baked into the meshes add up with the positions set in the code.

### The dial texture

`dial.svg` has a `viewBox` but no `width`/`height`, so `loadDialCanvas()` (in
`PainterWheel/assets.ts`) draws it on a 1024×1024 canvas. The numbers 0 to 10 are 30° apart,
like the positions of the pins. If you add a mark or move one, keep it consistent with
`PIN_STEP` in `PainterWheel.ts`.

## Life cycle

- `useWheelLockScene()` (`hooks.ts`) creates the scene when the canvas is mounted, and calls
  `scene.delete()` when it is unmounted. That releases every WebGL resource and stops the
  animation (`onEnd` is then never called).
- The GLB file is loaded only once and cached (`loadWheelLockGlb()`). The scene waits for it
  **and** for the dial texture (`loadWheelLockAssets()`) before creating the 3D objects.
  Before that, nothing is painted and `rotateRedWheel()` calls `onEnd()` right away.
- `WheelLockScene.ready` is a promise resolved once the 3D objects exist. `useWheelLockScene()`
  turns it into a `ready` boolean: the buttons are disabled until then, and `useInitialRotation()`
  uses it to start an animation as soon as the page is displayed (see `WheelLockView.tsx`).
- ⚠️ Don't create a mesh with a texture that is still loading: an empty texture is transparent,
  and the deferred shading keeps the alpha of the albedo, so the mesh would be invisible.
  Load the image first, then create the texture from it.
- The initial animation (`useInitialRotation()`) lifts the bar, then plays three fast rotations
  (`makeInitialSequence()` in `wheels.ts`): `sectors`, back in the other direction by a random
  number of sectors lower than `sectors`, then forward again by another such random number.
- The rotation buttons are disabled until the end of the initial animation, and while a
  rotation is running.
- After each rotation (or at the end of the initial sequence), `useRotationButtons()` checks
  `WheelLockScene.solved`. When all the wheels are at sector 0, the buttons are disabled
  for good, the bar moves back to lock the wheels, and `SuccessMessage` slides up from the bottom edge.
- To restart, the student clicks on "Recommencer" in the header: it reloads the page.

## Conventions

- Every message shown to the user must be translated into the 4 languages (`fr` is the reference).
- Use theme CSS variables for the colors of the UI (see `frontend/STYLES.md`).
  The colors of the 3D objects are plain CSS colors in the code (`wheels.ts`, `PainterDial.ts`).
- Format the files you change with `npx oxfmt <files>`. Don't format the whole project.
