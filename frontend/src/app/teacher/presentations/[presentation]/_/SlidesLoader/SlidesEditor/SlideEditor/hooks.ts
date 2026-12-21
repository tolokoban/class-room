import { Notif } from "@/components/Notification";
import { ApiError } from "@/service/calls/service";
import { useApiErrorTranslator } from "@/service/hooks/apiError";
import { useServicePresentationImageAdd } from "@/service/hooks/presentation";
import { convertToWebp, createWebpPreview } from "@/utils/image";

import { useTranslation } from "./translation";

/**
 * Shared by the editors of the slide (`MarkdownEditor`) and of the CSS of the page (`PageEditor`).
 * @returns A function that adds an image to the library of the presentation (in WebP, with its
 * preview), and resolves with its ID, or `null` if it failed: a notification explains why.
 */
export function useImageUpload(presentationId: number) {
  const tr = useTranslation();
  const translateError = useApiErrorTranslator();
  const imageAdd = useServicePresentationImageAdd(presentationId);

  return async (image: File): Promise<number | null> => {
    try {
      const [webp, preview] = await Promise.all([convertToWebp(image), createWebpPreview(image)]);
      return await imageAdd.mutate({ presentationId, image: webp, preview });
    } catch (error) {
      const reason = error instanceof ApiError ? ` ${translateError(error).message}` : "";
      Notif.error(`${tr.imageFailed$(image.name)}${reason}`);
      return null;
    }
  };
}
