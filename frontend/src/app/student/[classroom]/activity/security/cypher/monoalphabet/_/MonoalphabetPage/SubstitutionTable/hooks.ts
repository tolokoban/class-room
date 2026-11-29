import React from "react";

import { findDuplicates, type Guesses } from "../../cipher";

/**
 * Plain letters typed in more than one input of the substitution table
 * (recomputed only when the guesses change).
 */
export function useDuplicates(guesses: Guesses): Set<string> {
  return React.useMemo(() => findDuplicates(guesses), [guesses]);
}
