import { useModal } from "@tolokoban/ui";
import React from "react";

import { filterPlainText, getEncodableLetters } from "../pigpen";
import { KeyDialog } from "./KeyDialog";

/**
 * Plain text typed by the student, and the letters to draw as symbols.
 * Forbidden characters are removed as they are typed, and lower case letters are converted to upper case.
 * Beware: `ref` must be attached to the textarea, it is used to keep the caret
 * at the right place when characters are removed.
 */
export function usePigpen() {
  const ref = React.useRef<HTMLTextAreaElement | null>(null);
  const [text, setText] = React.useState("LIBERTE EGALITE FRATERNITE");
  const caret = React.useRef<number | null>(null);
  React.useLayoutEffect(() => {
    const textarea = ref.current;
    if (!textarea || caret.current === null) return;

    textarea.setSelectionRange(caret.current, caret.current);
    caret.current = null;
  }, [text]);
  const letters = React.useMemo(() => getEncodableLetters(text), [text]);
  return {
    ref,
    text,
    letters,
    /** Filters the new value, and puts the caret after the last character typed. */
    handleChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      const { value, selectionStart } = event.target;
      caret.current = filterPlainText(value.slice(0, selectionStart)).length;
      setText(filterPlainText(value));
    },
  };
}

/** Function that opens a modal with the image of the key of the cipher. */
export function useShowKey() {
  const modal = useModal();
  return () => {
    const hide = modal.show({
      content: <KeyDialog onClose={() => hide()} />,
    });
  };
}
