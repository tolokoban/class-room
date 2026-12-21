import {
  IconArrowDown,
  IconArrowUp,
  IconChevronDown,
  IconChevronRight,
  IconDelete,
  Theme,
  ViewFloatingButton,
  ViewTooltip,
  ViewTouchable,
} from "@tolokoban/ui";

import { isPlaneMarkdown, SlidePlane } from "@/components/ViewSlide";

import { FillFields } from "./FillFields";
import { MarkdownFields } from "./MarkdownFields";
import { PlaneBoxFields } from "./PlaneBoxFields";
import { PlaneSummary } from "./PlaneSummary";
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
  expanded: boolean;
  onExpand(): void;
  onCollapse(): void;
  onChange(this: void, update: (plane: SlidePlane) => SlidePlane): void;
  /** `1` to move the plane to the front, `-1` to the back. */
  onMove(this: void, delta: 1 | -1): void;
  onRemove(this: void): void;
  /** Opens the choice of another image of the library, or `undefined` if it is empty. */
  onPickImage?(this: void): void;
}

/**
 * A plane of the backgrounds or of the overlays: its fill, its position and its size.
 * And for markdown, its content and its CSS.
 */
export function PlaneCard({
  className,
  value,
  canMoveUp,
  canMoveDown,
  expanded,
  onExpand,
  onCollapse,
  onChange,
  onMove,
  onRemove,
  onPickImage,
}: PlaneCardProps) {
  const tr = useTranslation();

  return (
    <article className={$.join(className, Styles.planeCard)}>
      <header>
        <ViewTouchable onClick={() => (expanded ? onCollapse() : onExpand())}>
          {expanded ? <IconChevronDown /> : <IconChevronRight />}
          <PlaneSummary value={value} />
        </ViewTouchable>
        <div>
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
        </div>
      </header>
      {expanded && (
        <main>
          <FillFields value={value} onChange={onChange} onPickImage={onPickImage} />
          <PlaneBoxFields value={value} onChange={onChange} />
          {isPlaneMarkdown(value.fill) && <MarkdownFields value={value} onChange={onChange} />}
        </main>
      )}
    </article>
  );
}
