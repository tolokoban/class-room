import {
  IconArrowDown,
  IconArrowUp,
  IconDelete,
  Theme,
  ViewFloatingButton,
  ViewTooltip,
} from "@tolokoban/ui";

import { isPlaneImage, SlidePlane } from "@/components/ViewSlide";
import { getPresentationImageUrl } from "@/service/calls/presentation";

import { FillFields } from "./FillFields";
import { PlaneBoxFields } from "./PlaneBoxFields";
import { useTranslation } from "./translation";

import Styles from "./PlaneCard.module.css";

const $ = Theme.classNames;

export interface PlaneCardProps {
  className?: string;
  value: SlidePlane;
  /** It can be moved in front of the next plane. */
  canMoveUp: boolean;
  /** It can be moved behind the previous plane. */
  canMoveDown: boolean;
  onChange(this: void, update: (plane: SlidePlane) => SlidePlane): void;
  /** `1` to move the plane to the front, `-1` to the back. */
  onMove(this: void, delta: 1 | -1): void;
  onRemove(this: void): void;
  /** Opens the choice of another image of the library, or `undefined` if it is empty. */
  onPickImage?(this: void): void;
}

/** A plane of the backgrounds or of the overlays: its fill, its position and its size. */
export function PlaneCard({
  className,
  value,
  canMoveUp,
  canMoveDown,
  onChange,
  onMove,
  onRemove,
  onPickImage,
}: PlaneCardProps) {
  const tr = useTranslation();
  const imageId = isPlaneImage(value.fill) ? Number(value.fill.slice("image:".length)) : null;

  return (
    <article className={$.join(className, Styles.planeCard)}>
      <header>
        {imageId === null ? (
          <span style={{ background: value.fill }} />
        ) : (
          <img src={getPresentationImageUrl(imageId, undefined, true)} alt="" />
        )}
        <strong>{imageId === null ? tr.color : tr.image$(String(imageId))}</strong>
        <ViewTooltip content={tr.moveUp}>
          <ViewFloatingButton
            size="S"
            color="primary-5"
            colorHover="primary-6"
            icon={IconArrowUp}
            enabled={canMoveUp}
            onClick={() => onMove(1)}
          />
        </ViewTooltip>
        <ViewTooltip content={tr.moveDown}>
          <ViewFloatingButton
            size="S"
            color="primary-5"
            colorHover="primary-6"
            icon={IconArrowDown}
            enabled={canMoveDown}
            onClick={() => onMove(-1)}
          />
        </ViewTooltip>
        <ViewTooltip content={tr.remove}>
          <ViewFloatingButton
            size="S"
            color="error"
            colorHover="error"
            icon={IconDelete}
            onClick={onRemove}
          />
        </ViewTooltip>
      </header>
      <FillFields value={value} onChange={onChange} onPickImage={onPickImage} />
      <PlaneBoxFields value={value} onChange={onChange} />
    </article>
  );
}
