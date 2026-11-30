import React from "react";

import type { LetterCount } from "../../../../monoalphabet/_/cipher";
import { countDivisors, MAX_KEY_LENGTH, MIN_KEY_LENGTH } from "../../vigenere";
import type { PageState } from "../hooks";

/**
 * Step 2: the table of divisors (as `LetterCount` items, to be displayed by `<FrequencyList />`,
 * in the order of the lengths, without the lengths that divide no distance), and the key length typed by the student.
 * Beware: the key length is stored only when the student goes to the next step, and changing it
 * erases the letters of the key typed in step 3 (they were for another length).
 */
export function useStepDistances(page: PageState) {
  const { state, infos, update } = page;
  const [value, setValue] = React.useState(state?.keyLength ? `${state.keyLength}` : "");
  const divisors: LetterCount[] = React.useMemo(
    () =>
      countDivisors(infos.flatMap(({ gaps }) => gaps))
        // A length that divides no distance is noise: it is not listed.
        .filter(({ count }) => count > 0)
        .map(({ length, count }) => ({
          letter: `${length}`,
          count,
        })),
    [infos],
  );
  const keyLength = Number(value);
  const valid =
    Number.isInteger(keyLength) && keyLength >= MIN_KEY_LENGTH && keyLength <= MAX_KEY_LENGTH;
  return {
    divisors,
    value,
    valid,
    setValue,
    handlePrevious: () => update({ step: 1 }),
    handleNext: () => {
      if (!state || !valid) return;

      update({
        step: 3,
        keyLength,
        letters: keyLength === state.keyLength ? state.letters : [],
      });
    },
  };
}
