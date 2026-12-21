import React from "react";

import { HeadingsStyle, MAX_PLANES, PLANE_MARKDOWN, SlidePlane } from "@/components/ViewSlide";
import { useServicePresentationImages } from "@/service/hooks/presentation";

import { useImageUpload } from "../../hooks";
import { PlaneListKey } from "../layers";
import { addPlane, changePlane, getPlanes, movePlane, removePlane } from "./planes";

/** The default color of a new plane: white. */
const DEFAULT_COLOR = "#ffffff";

/**
 * The backgrounds or the overlays (`listKey`) of a style, and the functions that change them.
 * A new plane is put at the top of the list. An image pasted anywhere on the page (Ctrl+V)
 * (but in a field) is added to the library of the presentation, then as a new plane.
 */
export function usePlanesEditor(
  presentationId: number,
  value: HeadingsStyle,
  listKey: PlaneListKey,
  onChange: (update: (style: HeadingsStyle) => HeadingsStyle) => void,
) {
  const [expandedPlaneIndex, setExpandedPlaneIndex] = React.useState(0);
  const planes = getPlanes(value, listKey);
  /** The new plane is at the top of the list: it is expanded, to be edited. */
  const add = (fill: string) => {
    onChange((style) => addPlane(style, listKey, fill));
    setExpandedPlaneIndex(planes.length);
  };
  const upload = useUploads(presentationId, (id) => add(`image:${id}`));
  const picker = useLibraryPicker(presentationId, (target, id) => {
    const fill = `image:${id}`;
    if (target === "add") add(fill);
    else onChange((style) => changePlane(style, listKey, target, (plane) => ({ ...plane, fill })));
  });
  usePasteImage(upload.send);

  return {
    expandedPlaneIndex,
    setExpandedPlaneIndex,
    planes,
    isFull: planes.length >= MAX_PLANES,
    addColor: () => add(DEFAULT_COLOR),
    addMarkdown: () => add(PLANE_MARKDOWN),
    upload,
    picker,
    change: (index: number, change: (plane: SlidePlane) => SlidePlane) =>
      onChange((style) => changePlane(style, listKey, index, change)),
    move: (index: number, delta: 1 | -1) =>
      onChange((style) => movePlane(style, listKey, index, delta)),
    remove: (index: number) => onChange((style) => removePlane(style, listKey, index)),
  };
}

/** What the chosen image of the library is for: a new plane, or the plane at this index. */
type PickTarget = "add" | number;

/** The choice of an image of the library of the presentation (see `ImagePicker`). */
function useLibraryPicker(
  presentationId: number,
  onPick: (target: PickTarget, imageId: number) => void,
) {
  const { data } = useServicePresentationImages(presentationId);
  const images = React.useMemo(() => (data ?? []).map(({ id }) => id), [data]);
  const [target, setTarget] = React.useState<PickTarget | null>(null);

  return {
    images,
    isOpen: target !== null,
    open: (pickTarget: PickTarget) => setTarget(pickTarget),
    select: (imageId: number) => {
      if (target !== null) onPick(target, imageId);
      setTarget(null);
    },
    cancel: () => setTarget(null),
  };
}

/**
 * The upload of images to the library of the presentation.
 * @param onUploaded Called with the ID of each image, once uploaded.
 */
function useUploads(presentationId: number, onUploaded: (imageId: number) => void) {
  const upload = useImageUpload(presentationId);
  /** Number of images being uploaded. */
  const [pending, setPending] = React.useState(0);
  const send = async (files: File[]) => {
    const images = files.filter((file) => file.type.startsWith("image/"));
    setPending((count) => count + images.length);
    for (const image of images) {
      const id = await upload(image);
      setPending((count) => count - 1);
      if (id !== null) onUploaded(id);
    }
  };

  return { pending, send: (files: File[]) => void send(files) };
}

/**
 * Calls `onPaste` with the images pasted anywhere on the page (Ctrl+V), but in a field
 * (like the markdown of a plane, or its CSS).
 */
function usePasteImage(onPaste: (files: File[]) => void) {
  const ref = React.useRef(onPaste);
  React.useLayoutEffect(() => {
    ref.current = onPaste;
  });
  React.useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      if (isEditable(event.target)) return;

      const files = [...(event.clipboardData?.files ?? [])].filter((file) =>
        file.type.startsWith("image/"),
      );
      if (files.length === 0) return;

      event.preventDefault();
      ref.current(files);
    };
    document.addEventListener("paste", handlePaste);
    return () => document.removeEventListener("paste", handlePaste);
  }, []);
}

/** @returns `true` if `target` is a field where the user types (input, textarea, editor…). */
function isEditable(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.closest("input, textarea, [contenteditable]") !== null)
  );
}
