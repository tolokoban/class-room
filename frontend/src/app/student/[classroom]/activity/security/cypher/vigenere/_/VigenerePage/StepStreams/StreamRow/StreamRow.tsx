import { Theme, ViewTooltip } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useTranslation } from "../../../translation";
import type { StreamInfo } from "../../types";
import { useShowStream } from "./hooks";

import Styles from "./StreamRow.module.css";

const $ = Theme.classNames;

export interface StreamRowProps {
  className?: string;
  /** Index of the stream (0 for the first letter of the key). */
  index: number;
  stream: StreamInfo;
  /** Key letter typed by the student for this stream (`""` if none). */
  letter: string;
  onChange(value: string): void;
  onFocus(): void;
  onBlur(): void;
}

/**
 * A letter of the key: its input, the most frequent letter of its stream,
 * and a button to show the frequencies of all the letters of the stream.
 */
export function StreamRow({
  className,
  index,
  stream,
  letter,
  onChange,
  onFocus,
  onBlur,
}: StreamRowProps) {
  const tr = useTranslation();
  const showStream = useShowStream();
  return (
    <div className={$.join(className, Styles.streamRow)}>
      <ViewTooltip content={tr.keyLetterFor$(`${index + 1}`)} attach="top-left">
        <input
          aria-label={tr.keyLetterFor$(`${index + 1}`)}
          value={letter}
          maxLength={2}
          spellCheck={false}
          autoComplete="off"
          onFocus={(event) => {
            event.target.select();
            onFocus();
          }}
          onBlur={onBlur}
          onChange={(event) => onChange(event.target.value)}
        />
      </ViewTooltip>
      <span>
        {tr.mostFrequent} <b>{stream.mostFrequent}</b>
      </span>
      <UiButton variant="text" onClick={() => showStream(index, stream)}>
        {tr.more}
      </UiButton>
    </div>
  );
}
