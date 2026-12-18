import { Theme, ViewDialog, ViewProgress } from "@tolokoban/ui";

import { ExportJob, useSlideExporter } from "./hooks";
import { useTranslation } from "./translation";
import { ModalDialog } from "@/components/ModalDialog";
import { ActivityCard } from "@/components/SlidePreview";
import { SlideSource, SlideStyle, ViewSlide } from "@/components/ViewSlide";

import Styles from "./SlideExporter.module.css";

const $ = Theme.classNames;

export interface SlideExporterProps {
  className?: string;
  job: ExportJob;
  /** All the slides of the presentation (see `useDeck()`). */
  deck: SlideSource[];
  /** For each slide, the code of its activity, or `null` for a markdown slide. */
  activities: Array<string | null>;
  /** Styles of the whole presentation. */
  slideStyle: SlideStyle;
  /** See `ViewSlide`. */
  resolveUrl(this: void, url: string): string | undefined;
  /** Called when the export is finished, has failed, or is cancelled by the user. */
  onDone(this: void): void;
}

/**
 * Export slides as images of 1920×1080 pixels (a PDF, or WEBP files), with a dialog
 * that shows the progress. Each slide is rendered out of sight, exactly like the fullscreen
 * show on a 1920×1080 screen, then captured.
 * Mount it to start the export, unmount it to cancel.
 */
export function SlideExporter({
  className,
  job,
  deck,
  activities,
  slideStyle,
  resolveUrl,
  onDone,
}: SlideExporterProps) {
  const tr = useTranslation();
  const { refStage, index, step } = useSlideExporter(job, onDone);
  const activity = activities[index] ?? null;
  const total = job.indexes.length;

  return (
    <>
      <ModalDialog open>
        <ViewDialog title={tr.title} buttonCancel={{ children: tr.cancel, onClick: onDone }}>
          <ViewProgress
            value={step / total}
            label={tr.progress$(String(step + 1), String(total))}
          />
        </ViewDialog>
      </ModalDialog>
      <div className={$.join(className, Styles.slideExporter)} aria-hidden>
        <div ref={refStage}>
          {activity === null ? (
            <ViewSlide value={deck} index={index} resolveUrl={resolveUrl} slideStyle={slideStyle} />
          ) : (
            <ActivityCard className={Styles.activity} code={activity} />
          )}
        </div>
      </div>
    </>
  );
}
