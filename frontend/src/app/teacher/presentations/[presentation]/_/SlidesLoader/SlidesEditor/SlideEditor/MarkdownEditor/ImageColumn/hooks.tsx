import { IconDelete, IconFullscreen, IconImage, IconImport } from "@tolokoban/ui";
import React from "react";

import { useConfirm } from "@/components/Confirm";
import { useContextMenu } from "@/components/ContextMenu";
import { Notif } from "@/components/Notification";
import { ApiError } from "@/service/calls/service";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import {
  useServicePresentationImageDelete,
  useServicePresentationImages,
  useServicePresentationImageUpdate,
} from "@/service/hooks/presentation";
import { convertToWebp, createWebpPreview } from "@/utils/image";

import { useTranslation } from "./translation";

export interface ImageColumnOptions {
  presentationId: number;
  usedImages: ReadonlySet<number>;
  onInsert(imageId: number): void;
  onSaveNow(): Promise<void>;
}

/** The images of the presentation, their context menu, and the actions on them. */
export function useImageColumn({
  presentationId,
  usedImages,
  onInsert,
  onSaveNow,
}: ImageColumnOptions) {
  const tr = useTranslation();
  const { data, isLoading, error } = useServicePresentationImages(presentationId);
  const menu = useContextMenu();
  const [viewed, setViewed] = React.useState<number | null>(null);
  const { busy, track } = useBusyImages();
  const update = useImageUpdate(presentationId, track);
  const remove = useImageDelete(presentationId, onSaveNow, track);

  return {
    images: data ?? [],
    isLoading,
    error,
    isEmpty: data?.length === 0,
    /** IDs of the images being updated or deleted. */
    busy,
    /** Must be rendered. */
    menu,
    /** ID of the image displayed in fullscreen, or `null`. */
    viewed,
    closeViewer: () => setViewed(null),
    refFile: update.refFile,
    handleUpdateFile: update.handleFile,
    remove,
    openMenu: (event: React.MouseEvent, imageId: number) =>
      menu.open(event, [
        { label: tr.insert, icon: <IconImage />, onClick: () => onInsert(imageId) },
        { label: tr.update, icon: <IconImport />, onClick: () => update.choose(imageId) },
        { label: tr.preview, icon: <IconFullscreen />, onClick: () => setViewed(imageId) },
        "separator",
        {
          label: tr.delete,
          icon: <IconDelete />,
          disabled: usedImages.has(imageId),
          onClick: () => void remove(imageId),
        },
      ]),
  };
}

type Track = (imageId: number, action: () => Promise<void>, failure: string) => Promise<void>;

/**
 * @returns The IDs of the images being changed, and `track()` that runs an action on an image:
 * a notification shows `failure` (and the reason) if it fails.
 */
function useBusyImages() {
  const translateError = useApiErrorTranslator();
  const [busy, setBusy] = React.useState<ReadonlySet<number>>(() => new Set());
  const track: Track = async (imageId, action, failure) => {
    setBusy((current) => new Set(current).add(imageId));
    try {
      await action();
    } catch (error) {
      const reason = error instanceof ApiError ? ` ${translateError(error).message}` : "";
      Notif.error(`${failure}${reason}`);
    } finally {
      setBusy((current) => {
        const next = new Set(current);
        next.delete(imageId);
        return next;
      });
    }
  };
  return { busy, track };
}

/** Replace the content of an image by a file chosen with the hidden `<input>` of `refFile`. */
function useImageUpdate(presentationId: number, track: Track) {
  const tr = useTranslation();
  const service = useServicePresentationImageUpdate(presentationId);
  const refFile = React.useRef<HTMLInputElement | null>(null);
  const refTarget = React.useRef<number | null>(null);

  return {
    refFile,
    /** Ask for the file that will replace the image `imageId`. */
    choose: (imageId: number) => {
      refTarget.current = imageId;
      refFile.current?.click();
    },
    handleFile: (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      // The same file can be chosen again.
      event.target.value = "";
      const imageId = refTarget.current;
      if (!file || imageId === null) return;

      void track(
        imageId,
        async () => {
          const [image, preview] = await Promise.all([
            convertToWebp(file),
            createWebpPreview(file),
          ]);
          await service.mutate({ imageId, image, preview });
        },
        tr.updateFailed,
      );
    },
  };
}

/**
 * @returns A function that deletes an image, once confirmed. The slides are saved before:
 * the backend refuses to delete an image that a saved slide still uses.
 */
function useImageDelete(presentationId: number, onSaveNow: () => Promise<void>, track: Track) {
  const tr = useTranslation();
  const confirm = useConfirm();
  const service = useServicePresentationImageDelete(presentationId);

  return async (imageId: number) => {
    const confirmed = await confirm({ title: tr.deleteTitle, content: tr.deleteConfirm });
    if (!confirmed) return;

    await track(
      imageId,
      async () => {
        await onSaveNow();
        await service.mutate({ imageId });
      },
      tr.deleteFailed,
    );
  };
}
