import React from "react";

import { sanitizeSlideTag } from "@/service/calls/presentation-tags";

/** Maximum number of suggestions displayed. */
const MAX_MATCHES = 12;

/**
 * State of `TagInput`: the suggestions that match the text, the highlighted one,
 * and the keyboard handling (arrows, `Enter`, `Backspace`).
 */
export function useTagInput(
  value: string,
  suggestions: string[],
  {
    onChange,
    onAdd,
    onSubmit,
    onRemoveLast,
  }: {
    onChange: (value: string) => void;
    onAdd: (tag: string) => void;
    onSubmit: () => void;
    onRemoveLast: () => void;
  },
) {
  const [highlighted, setHighlighted] = React.useState(-1);
  const matches = React.useMemo(() => findMatches(suggestions, value), [suggestions, value]);
  const choose = (tag: string) => {
    setHighlighted(-1);
    onAdd(tag);
  };
  /** -1 (nothing highlighted) is between the last match and the first one. */
  const move = (step: number) => {
    const count = matches.length + 1;
    setHighlighted((current) => ((current + 1 + step + count) % count) - 1);
  };

  return {
    matches,
    /** Index in `matches`, or -1. */
    highlighted,
    choose,
    addValue: () => choose(value),
    handleChange: (event: React.ChangeEvent<HTMLInputElement>) => {
      setHighlighted(-1);
      onChange(sanitizeSlideTag(event.target.value));
    },
    handleKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (matches.length > 0) move(event.key === "ArrowDown" ? 1 : -1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        const tag = matches[highlighted] ?? value;
        if (tag) choose(tag);
        else onSubmit();
      } else if (event.key === "Backspace" && value === "") {
        onRemoveLast();
      }
    },
  };
}

/**
 * @returns The suggestions that start with `text`, then the ones that contain it elsewhere
 * (all of them if `text` is empty), but not `text` itself.
 */
export function findMatches(suggestions: string[], text: string): string[] {
  const starting = suggestions.filter((tag) => tag !== text && tag.startsWith(text));
  const containing = suggestions.filter((tag) => !tag.startsWith(text) && tag.includes(text));
  return [...starting, ...containing].slice(0, MAX_MATCHES);
}
