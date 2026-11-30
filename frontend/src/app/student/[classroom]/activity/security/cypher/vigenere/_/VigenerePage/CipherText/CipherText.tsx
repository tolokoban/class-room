import { Theme } from "@tolokoban/ui";
import React from "react";

import { useTranslation } from "../../translation";
import type { FocusedStream, GroupInfo } from "../types";
import { useColors, usePointerSelection, useSearchMatches } from "./hooks";

import Styles from "./CipherText.module.css";

const $ = Theme.classNames;

/** Default value of `matches`: always the same array, so that nothing scrolls. */
const NO_MATCH: number[] = [];

export interface CipherTextProps {
  className?: string;
  /** The encoded text: only uppercase letters. */
  cipher: string;
  /** Groups to highlight, each with its color. */
  infos: GroupInfo[];
  /** Plain letter of each position (`""` if not decoded), or `null` to show only the encoded text. */
  decoded: string[] | null;
  /** Stream to highlight, with its most frequent letter. */
  focused: FocusedStream | null;
  /** First letter of a group being selected. */
  anchor: number | null;
  /**
   * Start of each match of the search: these letters are underlined, and the first match is scrolled into view.
   * Beware: keep the same array (memoized) as long as the search does not change, or the text will scroll back.
   */
  matches?: number[];
  /** Number of letters of each match. */
  matchLength?: number;
  /** Click on a letter. Omit it (and `onDrag`) to make the letters not selectable. */
  onClick?(index: number): void;
  /** Selection of the letters from `start` to `end` by dragging. */
  onDrag?(start: number, end: number): void;
}

/**
 * The encoded text, as a flow of letters without spaces nor line breaks.
 * The letters of the highlighted groups get the color of their group,
 * and the decoded letters replace the encoded ones (bold blue on orange).
 */
export function CipherText({
  className,
  cipher,
  infos,
  decoded,
  focused,
  anchor,
  matches = NO_MATCH,
  matchLength = 0,
  onClick,
  onDrag,
}: CipherTextProps) {
  const tr = useTranslation();
  const ref = React.useRef<HTMLDivElement | null>(null);
  const colors = useColors(cipher.length, infos);
  const matched = useSearchMatches(ref, cipher.length, matches, matchLength);
  const { preview, handlers } = usePointerSelection(onClick, onDrag);
  const [from, to] = preview ? [Math.min(...preview), Math.max(...preview)] : [-1, -2];
  return (
    <div
      ref={ref}
      className={$.join(className, Styles.cipherText)}
      aria-label={tr.cipherText}
      data-selectable={Boolean(onClick)}
      {...handlers}
    >
      {cipher.split("").map((letter, index) => {
        const inStream = focused !== null && index % focused.length === focused.index;
        return (
          <span
            key={index}
            data-index={index}
            data-color={colors[index] < 0 ? undefined : colors[index]}
            data-decoded={decoded?.[index] ? true : undefined}
            data-stream={inStream || undefined}
            data-frequent={(inStream && letter === focused.mostFrequent) || undefined}
            data-selecting={index === anchor || (index >= from && index <= to) || undefined}
            data-match={matched[index] === 1 || undefined}
          >
            {decoded?.[index] || letter}
          </span>
        );
      })}
    </div>
  );
}
