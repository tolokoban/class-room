import { HeadingsStyle, MAX_PLANES, SlidePlane } from "@/components/ViewSlide";

import { PlaneListKey } from "../layers";

/** @returns The backgrounds or the overlays of `style` (an empty array if it has none). */
export function getPlanes(style: HeadingsStyle, key: PlaneListKey): SlidePlane[] {
  return style[key] ?? [];
}

/** @returns `style` with these planes (without the attribute if there is none). */
export function setPlanes(
  style: HeadingsStyle,
  key: PlaneListKey,
  planes: SlidePlane[],
): HeadingsStyle {
  const { [key]: _previous, ...rest } = style;
  return planes.length > 0 ? { ...rest, [key]: planes } : rest;
}

/** @returns `style` with a new plane at the top of the list, or `style` itself if it is full. */
export function addPlane(style: HeadingsStyle, key: PlaneListKey, fill: string): HeadingsStyle {
  const planes = getPlanes(style, key);
  if (planes.length >= MAX_PLANES) return style;

  return setPlanes(style, key, [...planes, { fill }]);
}

/** @returns `style` where the plane at `index` has been replaced by `update(plane)`. */
export function changePlane(
  style: HeadingsStyle,
  key: PlaneListKey,
  index: number,
  update: (plane: SlidePlane) => SlidePlane,
): HeadingsStyle {
  const planes = getPlanes(style, key);
  if (!planes[index]) return style;

  return setPlanes(
    style,
    key,
    planes.map((plane, position) => (position === index ? update(plane) : plane)),
  );
}

/** @returns `style` without the plane at `index`. */
export function removePlane(style: HeadingsStyle, key: PlaneListKey, index: number): HeadingsStyle {
  return setPlanes(
    style,
    key,
    getPlanes(style, key).filter((_, position) => position !== index),
  );
}

/**
 * @returns `style` where the plane at `index` has been swapped with its neighbour
 * (`delta` is `1` to put it above, `-1` below), or `style` itself if it can't move.
 */
export function movePlane(
  style: HeadingsStyle,
  key: PlaneListKey,
  index: number,
  delta: 1 | -1,
): HeadingsStyle {
  const planes = [...getPlanes(style, key)];
  const target = index + delta;
  if (!planes[index] || !planes[target]) return style;

  [planes[index], planes[target]] = [planes[target], planes[index]];
  return setPlanes(style, key, planes);
}

/**
 * @returns `plane` where the attribute `key` is `value`, or without it if `value` is `undefined`.
 */
export function setPlaneAttribute<K extends keyof SlidePlane>(
  plane: SlidePlane,
  key: K,
  value: SlidePlane[K] | undefined,
): SlidePlane {
  const { [key]: _previous, ...rest } = plane;
  return (value === undefined ? rest : { ...rest, [key]: value }) as SlidePlane;
}
