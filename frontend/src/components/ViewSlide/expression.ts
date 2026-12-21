/**
 * Small expressions, for the templates `${…}` of the markdown of the slides (see `template.ts`).
 *
 * - Values: numbers (`12`, `0.5`) and strings (`"…"` or `'…'`, with `\` escapes).
 * - Variables (`slideIndex`) and function calls (`tagCount("EXERCISE")`), given by the context.
 * - Operators, from the lowest precedence to the highest:
 *   `? :`, `||`, `&&`, `==` `!=`, `<` `<=` `>` `>=`, `+` `-`, `*` `/` `%`, unary `-` `+` `!`.
 * - `+` joins the strings (if one of the operands is a string), the other arithmetic operators
 *   only accept numbers. The comparisons give `1` or `0`. `0` and `""` are false.
 * - `&&`, `||` and `? :` only evaluate the operands they need.
 *
 * Any error (syntax, unknown name, wrong type, division by zero…) throws an `ExpressionError`.
 */

export type ExpressionValue = number | string;

export interface ExpressionContext {
  variables: Record<string, number>;
  functions: Record<string, (...args: ExpressionValue[]) => ExpressionValue>;
}

export class ExpressionError extends Error {}

type Node =
  | { kind: "value"; value: ExpressionValue }
  | { kind: "variable"; name: string }
  | { kind: "call"; name: string; args: Node[] }
  | { kind: "unary"; operator: string; operand: Node }
  | { kind: "binary"; operator: string; left: Node; right: Node }
  | { kind: "ternary"; condition: Node; ifTrue: Node; ifFalse: Node };

type Token =
  | { kind: "number"; value: number }
  | { kind: "string"; value: string }
  | { kind: "name"; value: string }
  | { kind: "operator"; value: string };

/** @returns The value of the expression `source` (see `expression.ts`). */
export function evaluateExpression(source: string, context: ExpressionContext): ExpressionValue {
  const parser = new Parser(tokenize(source));
  const node = parser.parseExpression();
  parser.expectEnd();
  return evaluate(node, context);
}

/** @returns `false` for `0` and `""`, `true` for any other value. */
export function isTruthy(value: ExpressionValue): boolean {
  return value !== 0 && value !== "";
}

/**
 * @returns The number as text, rounded to 6 decimals (to hide the errors of the floating
 * point numbers: `0.1 + 0.2` gives `0.3`).
 */
export function formatNumber(value: number): string {
  return String(Math.round(value * 1e6) / 1e6);
}

/** Operators of two characters first: `<=` is not `<` followed by `=`. */
const OPERATORS = [
  "==",
  "!=",
  "<=",
  ">=",
  "&&",
  "||",
  "<",
  ">",
  "+",
  "-",
  "*",
  "/",
  "%",
  "!",
].concat(["?", ":", "(", ")", ","]);
const RX_NUMBER = /^\d+(?:\.\d+)?/;
const RX_NAME = /^[A-Za-z_]\w*/;

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let position = 0;
  while (position < source.length) {
    const rest = source.slice(position);
    const space = /^\s+/.exec(rest);
    const number = RX_NUMBER.exec(rest);
    const name = RX_NAME.exec(rest);
    const operator = OPERATORS.find((candidate) => rest.startsWith(candidate));
    if (space) {
      position += space[0].length;
    } else if (number) {
      tokens.push({ kind: "number", value: Number(number[0]) });
      position += number[0].length;
    } else if (name) {
      tokens.push({ kind: "name", value: name[0] });
      position += name[0].length;
    } else if (rest.startsWith('"') || rest.startsWith("'")) {
      const end = findStringEnd(source, position);
      if (end < 0) throw new ExpressionError("Unterminated string");
      tokens.push({ kind: "string", value: unescape(source.slice(position + 1, end)) });
      position = end + 1;
    } else if (operator) {
      tokens.push({ kind: "operator", value: operator });
      position += operator.length;
    } else {
      throw new ExpressionError(`Unexpected character "${rest.charAt(0)}"`);
    }
  }
  return tokens;
}

/**
 * @returns The index of the quote that closes the string starting (with its quote) at `start`
 * in `source`, or `-1` if there is none.
 */
export function findStringEnd(source: string, start: number): number {
  const quote = source.charAt(start);
  for (let index = start + 1; index < source.length; index++) {
    const char = source.charAt(index);
    if (char === "\\") index++;
    else if (char === quote) return index;
  }
  return -1;
}

function unescape(text: string): string {
  return text.replace(/\\(.)/g, "$1");
}

/** Recursive descent parser: one method per level of precedence. */
class Parser {
  private position = 0;

  constructor(private readonly tokens: Token[]) {}

  parseExpression(): Node {
    const condition = this.parseBinary(0);
    if (!this.accept("?")) return condition;

    const ifTrue = this.parseExpression();
    this.expect(":");
    const ifFalse = this.parseExpression();
    return { kind: "ternary", condition, ifTrue, ifFalse };
  }

  expectEnd() {
    const token = this.tokens[this.position];
    if (token) throw new ExpressionError(`Unexpected "${token.value}"`);
  }

  /** Binary operators of `BINARY_LEVELS[level]` and above. */
  private parseBinary(level: number): Node {
    if (level >= BINARY_LEVELS.length) return this.parseUnary();

    let left = this.parseBinary(level + 1);
    for (;;) {
      const operator = BINARY_LEVELS[level].find((candidate) => this.accept(candidate));
      if (!operator) return left;

      const right = this.parseBinary(level + 1);
      left = { kind: "binary", operator, left, right };
    }
  }

  private parseUnary(): Node {
    const operator = ["-", "+", "!"].find((candidate) => this.accept(candidate));
    if (operator) return { kind: "unary", operator, operand: this.parseUnary() };

    return this.parsePrimary();
  }

  private parsePrimary(): Node {
    const token = this.tokens[this.position++];
    if (!token) throw new ExpressionError("Unexpected end of the expression");

    if (token.kind === "number" || token.kind === "string") {
      return { kind: "value", value: token.value };
    }
    if (token.kind === "name") {
      if (!this.accept("(")) return { kind: "variable", name: token.value };

      const args: Node[] = [];
      if (!this.accept(")")) {
        do args.push(this.parseExpression());
        while (this.accept(","));
        this.expect(")");
      }
      return { kind: "call", name: token.value, args };
    }
    if (token.value === "(") {
      const node = this.parseExpression();
      this.expect(")");
      return node;
    }
    throw new ExpressionError(`Unexpected "${token.value}"`);
  }

  private accept(operator: string): boolean {
    const token = this.tokens[this.position];
    if (token?.kind !== "operator" || token.value !== operator) return false;

    this.position++;
    return true;
  }

  private expect(operator: string) {
    if (!this.accept(operator)) throw new ExpressionError(`"${operator}" expected`);
  }
}

/** The binary operators, from the lowest precedence to the highest. */
const BINARY_LEVELS = [
  ["||"],
  ["&&"],
  ["==", "!="],
  ["<=", ">=", "<", ">"],
  ["+", "-"],
  ["*", "/", "%"],
];

function evaluate(node: Node, context: ExpressionContext): ExpressionValue {
  switch (node.kind) {
    case "value":
      return node.value;
    case "variable": {
      const value = context.variables[node.name];
      if (value === undefined) throw new ExpressionError(`Unknown variable "${node.name}"`);
      return value;
    }
    case "call": {
      const func = context.functions[node.name];
      if (!func) throw new ExpressionError(`Unknown function "${node.name}"`);
      return func(...node.args.map((arg) => evaluate(arg, context)));
    }
    case "unary": {
      const operand = evaluate(node.operand, context);
      if (node.operator === "!") return isTruthy(operand) ? 0 : 1;
      const value = asNumber(operand);
      return node.operator === "-" ? -value : value;
    }
    case "ternary":
      return evaluate(
        isTruthy(evaluate(node.condition, context)) ? node.ifTrue : node.ifFalse,
        context,
      );
    case "binary":
      return evaluateBinary(node.operator, node.left, node.right, context);
  }
}

function evaluateBinary(
  operator: string,
  leftNode: Node,
  rightNode: Node,
  context: ExpressionContext,
): ExpressionValue {
  const left = evaluate(leftNode, context);
  if (operator === "&&") return isTruthy(left) ? evaluate(rightNode, context) : left;
  if (operator === "||") return isTruthy(left) ? left : evaluate(rightNode, context);

  const right = evaluate(rightNode, context);
  switch (operator) {
    case "==":
      return left === right ? 1 : 0;
    case "!=":
      return left !== right ? 1 : 0;
    case "<":
    case "<=":
    case ">":
    case ">=":
      return compare(operator, left, right) ? 1 : 0;
    case "+":
      if (typeof left === "string" || typeof right === "string") {
        return toText(left) + toText(right);
      }
      return left + right;
  }
  const a = asNumber(left);
  const b = asNumber(right);
  if ((operator === "/" || operator === "%") && b === 0) {
    throw new ExpressionError("Division by zero");
  }
  if (operator === "-") return a - b;
  if (operator === "*") return a * b;
  return operator === "/" ? a / b : a % b;
}

function compare(operator: string, left: ExpressionValue, right: ExpressionValue): boolean {
  if (typeof left !== typeof right) {
    throw new ExpressionError("Only values of the same type can be compared");
  }
  if (operator === "<") return left < right;
  if (operator === "<=") return left <= right;
  if (operator === ">") return left > right;
  return left >= right;
}

function asNumber(value: ExpressionValue): number {
  if (typeof value !== "number") throw new ExpressionError(`A number is expected, not "${value}"`);
  return value;
}

/** @returns The value as it is displayed. */
export function toText(value: ExpressionValue): string {
  return typeof value === "number" ? formatNumber(value) : value;
}
