import React from "react";

import { captureSlide, EXPORT_HEIGHT, EXPORT_WIDTH, waitUntilReady } from "./capture";
import { makeJpegPdf } from "./pdf";
import { useTranslation } from "./translation";
import { Notif } from "@/components/Notification";
import { downloadBlob } from "@/utils/download";

export interface ExportJob {
  /** A PDF of all the slides of `indexes`, or one WEBP image per slide. */
  format: "pdf" | "webp";
  /** Indexes of the slides to export, in order. */
  indexes: number[];
  /** Quality of the images, from 0 to 1. */
  quality: number;
  /** Name of the downloaded file, without extension. */
  fileName: string;
}

/**
 * Export the slides of `job` one after the other: each one is displayed in the stage
 * (`refStage`), captured when it is ready, then the next one is displayed.
 * At the end, the file is downloaded and `onDone` is called (also after an error, which is
 * notified). Unmounting the component cancels the export.
 * @returns The ref of the stage, and the index of the slide to display in it.
 */
export function useSlideExporter(job: ExportJob, onDone: () => void) {
  const tr = useTranslation();
  const refStage = React.useRef<HTMLDivElement | null>(null);
  const [step, setStep] = React.useState(0);
  const refImages = React.useRef<Blob[]>([]);
  // Read through a ref: they must not restart the capture of the current slide.
  const refCallbacks = React.useRef({ tr, onDone });
  refCallbacks.current = { tr, onDone };
  React.useEffect(() => {
    const stage = refStage.current;
    if (!stage) return;

    let cancelled = false;
    const run = async () => {
      await waitUntilReady(stage);
      if (cancelled) return;

      const type = job.format === "pdf" ? "image/jpeg" : "image/webp";
      const image = await captureSlide(stage, type, job.quality);
      if (cancelled) return;

      refImages.current[step] = image;
      if (step + 1 < job.indexes.length) {
        setStep(step + 1);
        return;
      }
      await save(job, refImages.current);
      if (!cancelled) refCallbacks.current.onDone();
    };
    run().catch((error: unknown) => {
      if (cancelled) return;

      const { tr: translation, onDone: done } = refCallbacks.current;
      Notif.error(translation.error$(error instanceof Error ? error.message : String(error)));
      done();
    });
    return () => {
      cancelled = true;
    };
  }, [step, job]);

  return { refStage, index: job.indexes[step], step };
}

/**
 * Download the images: in a single PDF (they must be JPEG), or each one in its own file.
 * The name of an image ends with the extension of its real type: a browser that can't
 * encode WEBP gives PNG.
 */
async function save(job: ExportJob, images: Blob[]) {
  if (job.format === "pdf") {
    const jpegs = await Promise.all(
      images.map(async (image) => new Uint8Array(await image.arrayBuffer())),
    );
    downloadBlob(makeJpegPdf(jpegs, EXPORT_WIDTH, EXPORT_HEIGHT), `${job.fileName}.pdf`);
    return;
  }
  for (const image of images) {
    const extension = image.type.split("/")[1] ?? "webp";
    downloadBlob(image, `${job.fileName}.${extension}`);
  }
}
