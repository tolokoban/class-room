/**
 * Functions available in all the expressions of the templates (see `template.ts`),
 * whatever the slide:
 * - `join(list, separator)`: the items of the list as texts, separated by `separator`.
 *   `join(1..3, " | ")` gives `"1 | 2 | 3"`.
 * - `split(text, separator)`: the list of the parts of `text` between the separators.
 *   `split("a,b", ",")` gives `["a", "b"]`; with `""`, the list of the characters.
 *   The parts are always texts, even if they look like numbers.
 * - `push(list, item)`: the list with `item` added at its end.
 * - `pop(list)`: the list without its last item (the empty list stays empty).
 *
 * Each one can also be written as a method of its first argument (see `expression.ts`):
 * `cells.push(3)`, `line.split(",")`, `(1..3).join(" | ")`.
 *
 * The values are never modified: `push()` and `pop()` give a new list, and the variable keeps
 * its list until `@let cells = cells.push(3)`. Two variables never share the same list.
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
    return asList("join", list).map(toText).join(asText("join", separator));
  },
  push: (...args) => {
    const [list, item] = expectArguments("push", args, 2);
    return checkLength([...asList("push", list), item]);
  },
  pop: (...args) => {
    const [list] = expectArguments("pop", args, 1);
    return asList("pop", list).slice(0, -1);
  },
  split: (...args) => {
    const [text, separator] = expectArguments("split", args, 2).map((arg) => asText("split", arg));
    // `Array.from()` splits by characters, not by UTF-16 code units (emojis stay whole).
    return checkLength(separator === "" ? Array.from(text) : text.split(separator));
  },
};

function expectArguments(name: string, args: ExpressionValue[], count: number) {
  if (args.length !== count) {
    throw new ExpressionError("argumentsCount", name, toText(count));
  }
  return args;
}

function checkLength(list: ExpressionValue[]): ExpressionValue[] {
  if (list.length > MAX_LIST_LENGTH) {
    throw new ExpressionError("listTooLong", toText(MAX_LIST_LENGTH));
  }
  return list;
}

/** @returns The list argument of the function `name`. */
function asList(name: string, value: ExpressionValue): ExpressionValue[] {
  if (!Array.isArray(value)) throw new ExpressionError("listArgument", name, toText(value));

  return value;
}

/** @returns The text of a text argument of the function `name` (a number is turned into a text). */
function asText(name: string, value: ExpressionValue): string {
  if (Array.isArray(value)) throw new ExpressionError("textArgument", name, toText(value));

  return toText(value);
}
