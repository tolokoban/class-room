import { Theme } from "@tolokoban/ui";

import { getPigpenShape } from "../../pigpen";

import Styles from "./PigpenSymbol.module.css";

const $ = Theme.classNames;

export interface PigpenSymbolProps {
  className?: string;
  /** Upper case letter, from A to Z. Nothing is rendered for any other character. */
  letter: string;
}

/** Symbol that replaces `letter` in the pigpen cipher, drawn with the current text color. */
export function PigpenSymbol({ className, letter }: PigpenSymbolProps) {
  const shape = getPigpenShape(letter);
  if (!shape) return null;

  return (
    <svg className={$.join(className, Styles.pigpenSymbol)} viewBox="0 0 10 10">
      <path d={shape.path} />
      {shape.dot && <circle cx={shape.dot[0]} cy={shape.dot[1]} r={0.9} />}
    </svg>
  );
}
