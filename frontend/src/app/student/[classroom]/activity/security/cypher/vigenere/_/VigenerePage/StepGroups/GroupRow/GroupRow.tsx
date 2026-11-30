import { IconDelete, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import { useTranslation } from "../../../translation";
import { GroupSwatch } from "../../GroupSwatch";
import type { GroupInfo } from "../../types";

import Styles from "./GroupRow.module.css";

const $ = Theme.classNames;

export interface GroupRowProps {
  className?: string;
  /** Index of the color (see `[data-color]` in `CipherText.module.css`). */
  color: number;
  /** The group highlighted with this color, if any. */
  info?: GroupInfo;
  /** `true` if the next selected group will get this color. */
  active: boolean;
  onSelect(): void;
  onRemove(): void;
  /**
   * Called with `true` when the mouse enters the swatch of a group, and `false` when it leaves.
   * The page then shows the divisors of its distances in a box (see `DivisorsBox`).
   */
  onHover(hovered: boolean): void;
}

/**
 * A color to highlight a group of letters: a swatch to make it the active color,
 * the group with its number of occurrences (hover it to see the divisors of its distances),
 * and a button to remove it.
 */
export function GroupRow({
  className,
  color,
  info,
  active,
  onSelect,
  onRemove,
  onHover,
}: GroupRowProps) {
  const tr = useTranslation();
  return (
    <div className={$.join(className, Styles.groupRow)} data-active={active} onClick={onSelect}>
      <div onMouseEnter={() => info && onHover(true)} onMouseLeave={() => info && onHover(false)}>
        <GroupSwatch color={color}>{info?.group ?? "…"}</GroupSwatch>
      </div>
      <span>{info ? tr.groupOccurrences$(`${info.positions.length}`) : ""}</span>
      {info && (
        <ViewTooltip content={tr.removeGroup} attach="top-right">
          <span aria-label={tr.removeGroup}>
            <ViewFloatingButton
              size="S"
              icon={IconDelete}
              onClick={() => {
                onHover(false);
                onRemove();
              }}
            />
          </span>
        </ViewTooltip>
      )}
    </div>
  );
}
