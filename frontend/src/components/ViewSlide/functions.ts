/**
 * Functions available in all the expressions of the templates (see `template.ts`),
 * whatever the slide:
 * - `join(list, separator)`: the items of the list as texts, separated by `separator`.
 *   `join(1..3, " | ")` gives `"1 | 2 | 3"`.
 * - `split(text, separator)`: the list of the parts of `text` between the separators.
 *   `split("a,b", ",")` gives `["a", "b"]`; with `""`, the list of the characters.
 *   The parts are always texts, even if they look like numbers.
 *
 * A text argument can be a number (`split(2024, "")`), never a list.
 */

import {
  type ExpressionContext,
  ExpressionError,
  type ExpressionValue,
  MAX_LIST_LENGTH,
  toText,
} from "./expression";

export const TEMPLATE_FUNCTIONS: ExpressionContext["functions"] = {
  join: (...args) => {
    const [list, separator] = expectArguments("join", args, 2);
    if (!Array.isArray(list)) throw new ExpressionError("listArgument", "join", toText(list));

    return list.map(toText).join(asText("join", separator));
  },
  split: (...args) => {
    const [text, separator] = expectArguments("split", args, 2).map((arg) => asText("split", arg));
    // `Array.from()` splits by characters, not by UTF-16 code units (emojis stay whole).
    const parts = separator === "" ? Array.from(text) : text.split(separator);
    if (parts.length > MAX_LIST_LENGTH) {
      throw new ExpressionError("listTooLong", toText(MAX_LIST_LENGTH));
    }
    return parts;
  },
};

function expectArguments(name: string, args: ExpressionValue[], count: number) {
  if (args.length !== count) {
    throw new ExpressionError("argumentsCount", name, toText(count));
  }
  return args;
}

/** @returns The text of a text argument of the function `name` (a number is turned into a text). */
function asText(name: string, value: ExpressionValue): string {
  if (Array.isArray(value)) throw new ExpressionError("textArgument", name, toText(value));

  return toText(value);
}
