import React from "react";

import { Notif } from "@/components/Notification";
import { ApiError } from "@/service/calls/service";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { useServicePresentationImageAdd } from "@/service/hooks/presentation";
import { convertToWebp, createWebpPreview } from "@/utils/image";

import { useTranslation } from "./translation";

export interface ImageInputOptions {
  presentationId: number;
  slideKey: number;
  onChange(slideKey: number, update: (markdown: string) => string): void;
  placeholders: Set<string>;
}

/**
 * The images pasted, dropped, or chosen with the button of the editor,
 * and the insertion of the images already stored.
 */
export function useImageInput(options: ImageInputOptions) {
  const refText = React.useRef<HTMLTextAreaElement | null>(null);
  const refFiles = React.useRef<HTMLInputElement | null>(null);
  const [isDropping, setDropping] = React.useState(false);
  const upload = useImageUpload(options, refText);

  return {
    refText,
    refFiles,
    isDropping,
    openFiles: () => refFiles.current?.click(),
    /** Insert an image already stored at the cursor. */
    insertImage: (imageId: number) =>
      insertText(refText.current, `![](image:${imageId})`, (update) =>
        options.onChange(options.slideKey, update),
      ),
    handleFiles: (event: React.ChangeEvent<HTMLInputElement>) => {
      upload(listImages(event.target.files));
      // The same file can be chosen again.
      event.target.value = "";
    },
    handlePaste: (event: React.ClipboardEvent) => {
      const images = listImages(event.clipboardData.files);
      // Office applications also give a picture of the text that is copied.
      if (images.length === 0 || event.clipboardData.getData("text/plain").trim() !== "") return;

      event.preventDefault();
      upload(images);
    },
    dropHandlers: {
      onDragOver: (event: React.DragEvent) => {
        if (!event.dataTransfer.types.includes("Files")) return;

        event.preventDefault();
        setDropping(true);
      },
      onDragLeave: () => setDropping(false),
      onDrop: (event: React.DragEvent) => {
        if (!event.dataTransfer.types.includes("Files")) return;

        // Otherwise the browser leaves the application to display the file.
        event.preventDefault();
        setDropping(false);
        upload(listImages(event.dataTransfer.files));
      },
    },
  };
}

function listImages(files: FileList | null): File[] {
  return [...(files ?? [])].filter((file) => file.type.startsWith("image/"));
}

/** To give a different placeholder to each image, even with the same name. */
let uploadCount = 0;

/**
 * @returns A function that inserts images at the cursor: a placeholder is displayed
 * during the upload, then it is replaced by the markdown of the image.
 */
function useImageUpload(
  { presentationId, slideKey, onChange, placeholders }: ImageInputOptions,
  refText: React.RefObject<HTMLTextAreaElement | null>,
) {
  const tr = useTranslation();
  const translateError = useApiErrorTranslator();
  const imageAdd = useServicePresentationImageAdd(presentationId);
  const upload = async (image: File, placeholder: string) => {
    let markdown = "";
    try {
      const [webp, preview] = await Promise.all([convertToWebp(image), createWebpPreview(image)]);
      const id = await imageAdd.mutate({ presentationId, image: webp, preview });
      markdown = `![${getAltText(image.name)}](image:${id})`;
    } catch (error) {
      const reason = error instanceof ApiError ? ` ${translateError(error).message}` : "";
      Notif.error(`${tr.failed$(image.name)}${reason}`);
    }
    placeholders.delete(placeholder);
    keepCursor(refText.current, placeholder, markdown);
    onChange(slideKey, (value) => value.replace(placeholder, () => markdown));
  };

  return (images: File[]) => {
    const items = images.map((image) => ({
      image,
      placeholder: tr.uploading$(`${getAltText(image.name)} #${++uploadCount}`),
    }));
    if (items.length === 0) return;

    for (const { placeholder } of items) placeholders.add(placeholder);
    const text = items.map(({ placeholder }) => placeholder).join("\n\n");
    insertText(refText.current, text, (update) => onChange(slideKey, update));
    for (const { image, placeholder } of items) void upload(image, placeholder);
  };
}

/** @returns The name of a file without its extension, nor the special characters of markdown. */
function getAltText(name: string): string {
  return name
    .replace(/\.[^.]*$/, "")
    .replace(/[[\]()*_`<>\\!]/g, " ")
    .trim();
}

/** Insert a text at the cursor. */
function insertText(
  area: HTMLTextAreaElement | null,
  text: string,
  onChange: (update: (value: string) => string) => void,
) {
  area?.focus();
  // `execCommand` keeps the browser's undo history (Ctrl+Z).
  if (area && document.execCommand("insertText", false, text)) return;

  const [start, end] = area ? [area.selectionStart, area.selectionEnd] : [0, 0];
  onChange((value) => value.slice(0, start) + text + value.slice(end));
}

/**
 * The browser moves the cursor to the end of the text when React changes its value:
 * put it back where it was, once `search` is replaced by `replacement`.
 */
function keepCursor(area: HTMLTextAreaElement | null, search: string, replacement: string) {
  const index = area?.value.indexOf(search) ?? -1;
  if (!area || index < 0) return;

  const shift = (position: number) =>
    position >= index + search.length
      ? position + replacement.length - search.length
      : Math.min(position, index + replacement.length);
  const start = shift(area.selectionStart);
  const end = shift(area.selectionEnd);
  const { scrollTop } = area;
  requestAnimationFrame(() => {
    area.setSelectionRange(start, end);
    area.scrollTop = scrollTop;
  });
}
