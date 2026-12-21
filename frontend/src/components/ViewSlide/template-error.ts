/**
 * Errors of the templates (`${…}` and statements `@for`, `@if`…, see `template.ts`).
 *
 * The templates are applied to the markdown before it is parsed, without access to the
 * translations: an error is put in the markdown as a marker, that `remarkTemplateErrors()`
 * turns into a `<span data-template-error="…">`, displayed by `<TemplateError>` (translated).
 *
 * The marker is made of characters of the Unicode private use area around the error encoded
 * in hexadecimal: no character of it has a meaning in Markdown.
 * (`U+E000` is used by the styles of the images, see `remark-image-style.ts`.)
 */

import { isType } from "@tolokoban/type-guards";

/** The codes of the errors: each one is a key of the translations of `<TemplateError>`. */
export type TemplateErrorCode =
  // Expressions.
  | "unterminatedString"
  | "unexpectedCharacter"
  | "unexpectedToken"
  | "unexpectedEnd"
  | "expected"
  | "unknownVariable"
  | "unknownFunction"
  | "tagExpected"
  | "divisionByZero"
  | "notIndexable"
  | "noItem"
  | "rangeNotIntegers"
  | "listTooLong"
  | "listsCompared"
  | "differentTypes"
  | "numberExpected"
  | "infinite"
  | "missingBrace"
  | "methodExpected"
  | "argumentsCount"
  | "listArgument"
  | "textArgument"
  // Statements.
  | "listExpected"
  | "forSyntax"
  | "conditionExpected"
  | "letSyntax"
  | "nothingExpected"
  | "noOpenIf"
  | "endWithoutBlock"
  | "missingEnd"
  | "tooManyIterations"
  | "skipSyntax"
  | "skipOutsideLoop";

export interface TemplateErrorValue {
  /** An error of a statement is displayed on its own line. */
  kind: "expression" | "statement";
  /** The text of the template, as written by the teacher. */
  source: string;
  code: TemplateErrorCode;
  /** The values of the placeholders `$1`, `$2`… of the message. */
  args: string[];
}

const START = "\uE010";
const END = "\uE011";
const RX_MARKER = /\uE010([\da-f]*)\uE011/g;
/** Longest source displayed in an error. */
const MAX_SOURCE_LENGTH = 80;

/** @returns The marker of the error, to put in the markdown. */
export function encodeTemplateError(error: TemplateErrorValue): string {
  const source =
    error.source.length > MAX_SOURCE_LENGTH
      ? `${error.source.slice(0, MAX_SOURCE_LENGTH - 1)}…`
      : error.source;
  const bytes = new TextEncoder().encode(JSON.stringify({ ...error, source }));
  return START + Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("") + END;
}

/** @returns The error encoded in a marker (without its delimiters), or `null` if it is invalid. */
export function decodeTemplateError(hexa: string): TemplateErrorValue | null {
  try {
    const bytes = new Uint8Array(hexa.match(/../g)?.map((byte) => parseInt(byte, 16)) ?? []);
    const value: unknown = JSON.parse(new TextDecoder().decode(bytes));
    return isTemplateErrorValue(value) ? value : null;
  } catch {
    return null;
  }
}

/**
 * @returns The parts of `text`, in order: the texts, and the errors (as the hexadecimal content
 * of their markers).
 */
export function splitTemplateErrors(text: string): Array<{ text: string } | { error: string }> {
  const parts: Array<{ text: string } | { error: string }> = [];
  let last = 0;
  for (const match of text.matchAll(RX_MARKER)) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index) });
    parts.push({ error: match[1] });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

/** @returns `true` if `text` contains at least one error. */
export function hasTemplateErrors(text: string): boolean {
  return text.includes(START);
}

function isTemplateErrorValue(value: unknown): value is TemplateErrorValue {
  return (
    isType(value, {
      kind: "string",
      source: "string",
      code: "string",
      args: ["array", "string"],
    }) &&
    (value.kind === "expression" || value.kind === "statement")
  );
}
