import { IconBack, Theme, ViewSpinner } from "@tolokoban/ui";

import { makeGoto } from "@/app/routes";
import { UiButton } from "@/components/UiButton";
import { useServicePresentationSlides } from "@/service/hooks/presentation";

import { SlidesEditor } from "./SlidesEditor";
import { useTranslation } from "./translation";

import Styles from "./SlidesLoader.module.css";

const $ = Theme.classNames;

export interface SlidesLoaderProps {
  className?: string;
  presentationId: number;
}

/** Load the slides of a presentation, then display their editor. */
export function SlidesLoader({ className, presentationId }: SlidesLoaderProps) {
  const tr = useTranslation();
  const { isLoading, error, data, reload } = useServicePresentationSlides(presentationId);
  if (data) {
    return (
      <SlidesEditor
        key={data.revision}
        className={className}
        presentationId={presentationId}
        initial={data}
        onReload={reload}
      />
    );
  }

  return (
    <div className={$.join(className, Styles.slidesLoader)}>
      {isLoading && <ViewSpinner />}
      {error && <p>{error.message}</p>}
      <UiButton icon={IconBack} onClick={makeGoto("/teacher/presentations")}>
        {tr.back}
      </UiButton>
    </div>
  );
}
