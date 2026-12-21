import { IconAdd, Theme } from "@tolokoban/ui";
import React from "react";

import { UiButton } from "@/components/UiButton";

import { useTagInput } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./TagInput.module.css";

const $ = Theme.classNames;

export interface TagInputProps {
  className?: string;
  /** Text of the input, already sanitized. */
  value: string;
  /** Existing tags proposed by the auto-completion (the current ones excluded). */
  suggestions: string[];
  enabled: boolean;
  onChange(this: void, value: string): void;
  onAdd(this: void, tag: string): void;
  /** `Enter` in the empty input. */
  onSubmit(this: void): void;
  /** `Backspace` in the empty input. */
  onRemoveLast(this: void): void;
}

/**
 * Input of a new tag: what is typed is turned into a valid tag, and the matching existing tags
 * are listed below (a combobox: the arrow keys choose one, `Enter` adds it).
 */
export function TagInput({ className, value, suggestions, enabled, ...handlers }: TagInputProps) {
  const tr = useTranslation();
  const id = React.useId();
  const input = useTagInput(value, suggestions, handlers);
  const optionId = (index: number) => `${id}-${index}`;

  return (
    <div className={$.join(className, Styles.tagInput)}>
      <div>
        <input
          role="combobox"
          aria-label={tr.label}
          aria-autocomplete="list"
          aria-expanded={input.matches.length > 0}
          aria-controls={id}
          aria-activedescendant={input.highlighted < 0 ? undefined : optionId(input.highlighted)}
          placeholder={tr.label}
          value={value}
          disabled={!enabled}
          autoFocus
          onChange={input.handleChange}
          onKeyDown={input.handleKeyDown}
        />
        <UiButton icon={IconAdd} enabled={enabled && value !== ""} onClick={input.addValue}>
          {tr.add}
        </UiButton>
      </div>
      <ul id={id} role="listbox" aria-label={tr.suggestions} hidden={input.matches.length === 0}>
        {input.matches.map((tag, index) => (
          // The keyboard is handled by the input (combobox pattern).
          // oxlint-disable-next-line jsx-a11y/click-events-have-key-events
          <li
            key={tag}
            id={optionId(index)}
            role="option"
            aria-selected={index === input.highlighted}
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => input.choose(tag)}
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}
