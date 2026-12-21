/**
 * Statements of the templates of the markdown of the slides (see `template.ts`): lines that
 * start with `@` (after any indentation) followed by a reserved word.
 *
 * ```md
 * @let table = 3
 * @for i in 1..10
 * - ${i} × ${table} = ${i * table}
 * @end
 * @if slideIndex == 0
 * First
 * @elif slideIndex == 1
 * Second
 * @else
 * Other
 * @end
 * ```
 *
 * - `@for item in list` or `@for index, item in list` repeats the lines up to its `@end`:
 *   the variables are only defined inside of the loop. `@let` inside a loop is local to it too.
 * - `@if`, `@elif`, `@else` keep the lines of the first true condition, up to the `@end`.
 * - `@let name = expression` defines a variable for the lines that follow.
 * - `@set name = expression` changes the value of the closest variable with this name, even if it
 *   is defined outside of the loop: it is the way to accumulate values in a loop.
 * - `@skip first` (or `@skip last`) keeps the lines up to its `@end`, except for the first (or
 *   the last) iteration of the closest `@for` around it: for the separators between the items.
 *
 * The statements lines are removed, the other lines are kept as they are (no dedent).
 * A statement in fenced code is not one, neither is an escaped one (`\@for`). A statement that
 * is not valid (syntax, unknown name, `@end` without block, block without `@end`…) is replaced by
 * an error, on its own line (see `template-error.ts`). The content of a block without `@end` is
 * kept, as if the block was not there.
 *
 * The names of these statements must never be used by the pragmas of `deck.ts`.
 */

import {
  evaluateExpression,
  type ExpressionContext,
  ExpressionError,
  isTruthy,
  toText,
} from "./expression";
import { encodeTemplateError, type TemplateErrorCode } from "./template-error";

/** Maximum number of iterations of all the loops of a markdown: a template must never hang. */
export const MAX_ITERATIONS = 10_000;

export type TemplateNode =
  | { kind: "lines"; code: boolean; lines: string[] }
  | ErrorNode
  | { kind: "let" | "set"; line: string; name: string; expression: string }
  | ForNode
  | IfNode
  | SkipNode;

interface ErrorNode {
  kind: "error";
  line: string;
  code: TemplateErrorCode;
  args: string[];
}

interface ForNode {
  kind: "for";
  line: string;
  index: string | null;
  item: string;
  expression: string;
  body: TemplateNode[];
}

interface IfNode {
  kind: "if";
  /** `condition` is `null` for `@else`. */
  branches: Array<{ line: string; condition: string | null; body: TemplateNode[] }>;
}

interface SkipNode {
  kind: "skip";
  line: string;
  which: "first" | "last";
  body: TemplateNode[];
}

/** The iteration of the closest loop around the nodes being rendered. */
interface LoopState {
  index: number;
  count: number;
}

/** Renders the text lines (not the code) with the variables of their scope. */
export type TextRenderer = (text: string, context: ExpressionContext) => string;

const RX_STATEMENT = /^\s*@(for|if|elif|else|end|let|set|skip)\b(.*)$/;
const RX_STATEMENT_ANYWHERE = /^\s*@(?:for|if|elif|else|end|let|set|skip)\b/m;
const RX_FENCE = /^\s*(```|~~~)/;
const RX_FOR = /^\s+([A-Za-z_]\w*)(?:\s*,\s*([A-Za-z_]\w*))?\s+in\s+(\S.*)$/;
const RX_SKIP = /^\s+(first|last)\s*$/;
const RX_LET = /^\s+([A-Za-z_]\w*)\s*=\s*(\S.*)$/;
const RX_CONDITION = /^\s+(\S.*)$/;
const RX_BLANK = /^\s*$/;

/** @returns `true` if `markdown` may contain statements. */
export function hasStatements(markdown: string): boolean {
  return RX_STATEMENT_ANYWHERE.test(markdown);
}

/** A block whose `@end` has not been read yet. */
interface OpenBlock {
  node: ForNode | IfNode | SkipNode;
  /** Body in which the node is (its last item). */
  parent: TemplateNode[];
}

/** @returns The tree of the statements of `markdown`. */
export function parseStatements(markdown: string): TemplateNode[] {
  const root: TemplateNode[] = [];
  const stack: OpenBlock[] = [];
  const body = () => {
    const top = stack[stack.length - 1];
    if (!top) return root;
    return top.node.kind === "if" ? lastBranch(top.node).body : top.node.body;
  };
  let fence: string | null = null;
  for (const line of markdown.split("\n")) {
    const marker = RX_FENCE.exec(line)?.[1];
    if (fence !== null || marker !== undefined) {
      if (fence === null) fence = marker!;
      else if (marker === fence) fence = null;
      pushLine(body(), line, true);
      continue;
    }
    const statement = RX_STATEMENT.exec(line);
    if (statement) parseStatement(line, statement[1], statement[2], stack, body());
    else pushLine(body(), line, false);
  }
  // The blocks without `@end` are errors: their content is kept, as if they were not there.
  while (stack.length > 0) {
    const { node, parent } = stack.pop()!;
    parent.pop();
    const line = node.kind === "if" ? node.branches[0].line : node.line;
    parent.push(
      { kind: "error", line, code: "missingEnd", args: [node.kind] },
      ...(node.kind === "if" ? node.branches.flatMap((branch) => branch.body) : node.body),
    );
  }
  return root;
}

function parseStatement(
  line: string,
  name: string,
  args: string,
  stack: OpenBlock[],
  body: TemplateNode[],
) {
  const top = stack[stack.length - 1]?.node;
  const ifNode = top?.kind === "if" && lastBranch(top).condition !== null ? top : null;
  const inLoop = stack.some(({ node }) => node.kind === "for");
  const error = getSyntaxError(name, args, {
    hasBlock: top !== undefined,
    hasIf: ifNode !== null,
    inLoop,
  });
  if (error) {
    body.push({ kind: "error", line, ...error });
  } else if (name === "for") {
    const [, first, second, expression] = RX_FOR.exec(args)!;
    const node: ForNode = {
      kind: "for",
      line,
      index: second ? first : null,
      item: second ?? first,
      expression,
      body: [],
    };
    body.push(node);
    stack.push({ node, parent: body });
  } else if (name === "if") {
    const node: IfNode = { kind: "if", branches: [{ line, condition: args.trim(), body: [] }] };
    body.push(node);
    stack.push({ node, parent: body });
  } else if (name === "elif" || name === "else") {
    const condition = name === "elif" ? args.trim() : null;
    ifNode!.branches.push({ line, condition, body: [] });
  } else if (name === "skip") {
    const which = RX_SKIP.exec(args)![1] as SkipNode["which"];
    const node: SkipNode = { kind: "skip", line, which, body: [] };
    body.push(node);
    stack.push({ node, parent: body });
  } else if (name === "end") {
    stack.pop();
  } else {
    const [, variable, expression] = RX_LET.exec(args)!;
    body.push({ kind: name === "set" ? "set" : "let", line, name: variable, expression });
  }
}

/** Where a statement is. */
interface StatementPlace {
  /** `true` if a block (`@for`, `@if` or `@skip`) is open. */
  hasBlock: boolean;
  /** `true` if the open block is a `@if` that can get an `@elif` or an `@else`. */
  hasIf: boolean;
  /** `true` if the statement is inside a `@for`. */
  inLoop: boolean;
}

/** @returns The error of the statement `@{name}{args}`, or `null` if it is valid. */
function getSyntaxError(
  name: string,
  args: string,
  { hasBlock, hasIf, inLoop }: StatementPlace,
): Pick<ErrorNode, "code" | "args"> | null {
  const blank = RX_BLANK.test(args);
  switch (name) {
    case "for":
      return RX_FOR.test(args) ? null : { code: "forSyntax", args: [] };
    case "let":
      return RX_LET.test(args) ? null : { code: "letSyntax", args: [] };
    case "set":
      return RX_LET.test(args) ? null : { code: "setSyntax", args: [] };
    case "if":
    case "elif":
      if (name === "elif" && !hasIf) return { code: "noOpenIf", args: [name] };
      return RX_CONDITION.test(args) ? null : { code: "conditionExpected", args: [name] };
    case "else":
      if (!hasIf) return { code: "noOpenIf", args: [name] };
      return blank ? null : { code: "nothingExpected", args: [name] };
    case "skip":
      if (!RX_SKIP.test(args)) return { code: "skipSyntax", args: [] };
      return inLoop ? null : { code: "skipOutsideLoop", args: [] };
    default:
      if (!hasBlock) return { code: "endWithoutBlock", args: [] };
      return blank ? null : { code: "nothingExpected", args: [name] };
  }
}

type Variables = ExpressionContext["variables"];

/** @returns The scope (in the prototype chain of `variables`) that defines `name`, if any. */
function findOwner(variables: Variables, name: string): Variables | null {
  for (let scope: Variables | null = variables; scope; scope = Object.getPrototypeOf(scope)) {
    if (Object.prototype.hasOwnProperty.call(scope, name)) return scope;
  }
  return null;
}

function isSkipped(which: SkipNode["which"], { index, count }: LoopState): boolean {
  return which === "first" ? index === 0 : index === count - 1;
}

function lastBranch(node: IfNode): IfNode["branches"][number] {
  return node.branches[node.branches.length - 1];
}

function pushLine(body: TemplateNode[], line: string, code: boolean) {
  const last = body[body.length - 1];
  if (last?.kind === "lines" && last.code === code) last.lines.push(line);
  else body.push({ kind: "lines", code, lines: [line] });
}

/**
 * @returns The markdown of the tree, with the variables of `context`.
 * `context` is not modified: `@let` and `@set` change a copy of its variables.
 *
 * The variables of a scope are an object whose prototype is the variables of the scope around
 * it: the expressions read them all, `@let` defines its variable in the scope of its lines, and
 * `@set` changes the variable in the scope where it is defined.
 */
export function renderStatements(
  nodes: TemplateNode[],
  context: ExpressionContext,
  renderText: TextRenderer,
): string {
  const output: string[] = [];
  const variables: Variables = Object.assign(Object.create(null), context.variables);
  const scope = { ...context, variables };
  new Renderer(renderText, output).render(nodes, scope, null);
  return output.join("\n");
}

class Renderer {
  private iterations = 0;

  constructor(
    private readonly renderText: TextRenderer,
    private readonly output: string[],
  ) {}

  render(nodes: TemplateNode[], scope: ExpressionContext, loop: LoopState | null) {
    for (const node of nodes) {
      switch (node.kind) {
        case "lines":
          this.output.push(
            node.code ? node.lines.join("\n") : this.renderText(node.lines.join("\n"), scope),
          );
          break;
        case "error":
          this.error(node.line, node.code, node.args);
          break;
        case "let":
          this.attempt(node.line, () => {
            scope.variables[node.name] = evaluateExpression(node.expression, scope);
          });
          break;
        case "set":
          this.attempt(node.line, () => {
            const owner = findOwner(scope.variables, node.name);
            if (!owner) throw new ExpressionError("unknownVariable", node.name);

            owner[node.name] = evaluateExpression(node.expression, scope);
          });
          break;
        case "if":
          this.renderIf(node, scope, loop);
          break;
        case "skip":
          if (!loop || !isSkipped(node.which, loop)) this.render(node.body, scope, loop);
          break;
        case "for":
          this.renderFor(node, scope);
          break;
      }
    }
  }

  private renderIf(node: IfNode, scope: ExpressionContext, loop: LoopState | null) {
    for (const { line, condition, body } of node.branches) {
      // An invalid condition is displayed, and is false.
      const matches =
        condition === null ||
        this.attempt(line, () => isTruthy(evaluateExpression(condition, scope)));
      if (matches) {
        this.render(body, scope, loop);
        return;
      }
    }
  }

  private renderFor(node: ForNode, scope: ExpressionContext) {
    const list = this.attempt(node.line, () => {
      const value = evaluateExpression(node.expression, scope);
      if (!Array.isArray(value)) throw new ExpressionError("listExpected", toText(value));
      return value;
    });
    if (!list) return;

    const count = list.length;
    for (const [index, item] of list.entries()) {
      if (++this.iterations > MAX_ITERATIONS) {
        this.error(node.line, "tooManyIterations", [toText(MAX_ITERATIONS)]);
        return;
      }
      const variables: Variables = Object.create(scope.variables);
      variables[node.item] = item;
      if (node.index) variables[node.index] = index;
      this.render(node.body, { ...scope, variables }, { index, count });
    }
  }

  /** @returns The result of `action`, or `false` if it fails: then its error is displayed. */
  private attempt<T>(line: string, action: () => T): T | false {
    try {
      return action();
    } catch (error) {
      if (!(error instanceof ExpressionError)) throw error;
      this.error(line, error.code, error.args);
      return false;
    }
  }

  /**
   * Displays the error of the statement `line`, on its own line. Its indentation is kept (to stay
   * in a list item), but at most 3 spaces: with 4, the line would be an indented code block.
   */
  private error(line: string, code: TemplateErrorCode, args: string[]) {
    const indentation = /^\s*/.exec(line)![0].replace(/\t/g, "    ").slice(0, 3);
    const source = line.trim();
    this.output.push(indentation + encodeTemplateError({ kind: "statement", source, code, args }));
  }
}
