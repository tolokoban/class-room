import React from "react";

import { sanitizeSlideTag, SLIDE_MAX_TAGS } from "@/service/calls/presentation-tags";

/**
 * State of `TagsDialog`: the tags, and the text of the input.
 * @param onValidate Called with the tags, plus the text of the input if it is not empty
 * (the user may validate without pressing `Enter` first).
 */
export function useTagsDialog(initial: string[], onValidate: (tags: string[]) => void) {
  const [tags, setTags] = React.useState(initial);
  const [text, setText] = React.useState("");
  const full = tags.length >= SLIDE_MAX_TAGS;

  return {
    tags,
    text,
    setText,
    /** No more tags can be added. */
    full,
    /** Add a tag (sanitized) and empty the input. Nothing happens if it is already there. */
    add: (value: string) => {
      setText("");
      setTags((current) => addTag(current, value));
    },
    remove: (tag: string) => setTags((current) => current.filter((item) => item !== tag)),
    removeLast: () => setTags((current) => current.slice(0, -1)),
    validate: () => onValidate(addTag(tags, text)),
  };
}

/**
 * @returns `tags` with `value` (sanitized) at the end, or `tags` itself if `value` is empty,
 * already there, or if there are already `SLIDE_MAX_TAGS` tags.
 */
export function addTag(tags: string[], value: string): string[] {
  const tag = sanitizeSlideTag(value);
  if (!tag || tags.includes(tag) || tags.length >= SLIDE_MAX_TAGS) return tags;

  return [...tags, tag];
}
