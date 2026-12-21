import { IconLanguageMarkdown, Theme } from "@tolokoban/ui";

import { isPlaneImage, isPlaneMarkdown, SlidePlane } from "@/components/ViewSlide";
import { getPresentationImageUrl } from "@/service/calls/presentation";

import { useTranslation } from "./translation";

import Styles from "./PlaneSummary.module.css";

const $ = Theme.classNames;

export interface PlaneSummaryProps {
  className?: string;
  value: SlidePlane;
}

/**
 * The preview of the fill of a plane (a color, an image or the markdown icon) and its name:
 * for markdown, the start of its content.
 */
export function PlaneSummary({ className, value }: PlaneSummaryProps) {
  const tr = useTranslation();
  const { fill } = value;

  if (isPlaneMarkdown(fill)) {
    const excerpt = (value.markdown ?? "").trim().split("\n")[0];
    return (
      <div className={$.join(className, Styles.planeSummary)}>
        <IconLanguageMarkdown />
        <strong>{excerpt || tr.markdown}</strong>
      </div>
    );
  }

  const imageId = isPlaneImage(fill) ? Number(fill.slice("image:".length)) : null;
  return (
    <div className={$.join(className, Styles.planeSummary)}>
      {imageId === null ? (
        <span style={{ background: fill }} />
      ) : (
        <img src={getPresentationImageUrl(imageId, undefined, true)} alt="" />
      )}
      <strong>{imageId === null ? tr.color : tr.image$(String(imageId))}</strong>
    </div>
  );
}
