import { normalizeText } from "../../../../monoalphabet/_/cipher";
import { isKeyFound } from "../../vigenere";
import type { PageState } from "../hooks";

/**
 * Step 3: the key letters typed by the student, and whether they decode the whole text.
 */
export function useStepStreams(page: PageState) {
  const { state, update, setFocusedIndex } = page;
  const keyLength = state?.keyLength ?? 0;
  const letters = Array.from({ length: keyLength }, (_, index) => state?.letters[index] ?? "");
  return {
    keyLength,
    letters,
    solved: state ? isKeyFound(letters, state.key) : false,
    handlePrevious: () => {
      setFocusedIndex(null);
      update({ step: 2 });
    },
    /** Keeps only the last letter typed in the input of the stream `index`. */
    handleLetter: (index: number, value: string) => {
      const letter = normalizeText(value)
        .replace(/[^A-Z]/g, "")
        .slice(-1);
      update({ letters: letters.map((item, i) => (i === index ? letter : item)) });
    },
  };
}
