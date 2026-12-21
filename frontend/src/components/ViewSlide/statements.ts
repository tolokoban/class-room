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
 *
 * The statements lines are removed, the other lines are kept as they are (no dedent).
 * A statement in fenced code is not one. A statement that is not valid (syntax, unknown name,
 * `@end` without block, block without `@end`…) is displayed as text, escaped as `\@…`, so the
 * teacher sees the error: like `\@for`, which is the way to display such a line.
 *
 * The names of these statements must never be used by the pragmas of `deck.ts`.
 */

import {
  evaluateExpression,
  type ExpressionContext,
  ExpressionError,
  isTruthy,
} from "./expression";

/** Maximum number of iterations of all the loops of a markdown: a template must never hang. */
export const MAX_ITERATIONS = 10_000;

export type TemplateNode =
  | { kind: "lines"; code: boolean; lines: string[] }
  | { kind: "error"; line: string }
  | { kind: "let"; line: string; name: string; expression: string }
  | ForNode
  | IfNode;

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

/** Renders the text lines (not the code) with the variables of their scope. */
export type TextRenderer = (text: string, context: ExpressionContext) => string;

const RX_STATEMENT = /^\s*@(for|if|elif|else|end|let)\b(.*)$/;
const RX_STATEMENT_ANYWHERE = /^\s*@(?:for|if|elif|else|end|let)\b/m;
const RX_FENCE = /^\s*(```|~~~)/;
const RX_FOR = /^\s+([A-Za-z_]\w*)(?:\s*,\s*([A-Za-z_]\w*))?\s+in\s+(\S.*)$/;
const RX_LET = /^\s+([A-Za-z_]\w*)\s*=\s*(\S.*)$/;
const RX_CONDITION = /^\s+(\S.*)$/;
const RX_BLANK = /^\s*$/;

/** @returns `true` if `markdown` may contain statements. */
export function hasStatements(markdown: string): boolean {
  return RX_STATEMENT_ANYWHERE.test(markdown);
}

/** A block whose `@end` has not been read yet. */
interface OpenBlock {
  node: ForNode | IfNode;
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
    return top.node.kind === "for" ? top.node.body : lastBranch(top.node).body;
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
    if (node.kind === "for") parent.push({ kind: "error", line: node.line }, ...node.body);
    else {
      for (const branch of node.branches) {
        parent.push({ kind: "error", line: branch.line }, ...branch.body);
      }
    }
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
  const blank = RX_BLANK.test(args);
  const forArgs = RX_FOR.exec(args);
  const letArgs = RX_LET.exec(args);
  const condition = RX_CONDITION.exec(args)?.[1];
  if (name === "for" && forArgs) {
    const [, first, second, expression] = forArgs;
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
  } else if (name === "if" && condition) {
    const node: IfNode = { kind: "if", branches: [{ line, condition, body: [] }] };
    body.push(node);
    stack.push({ node, parent: body });
  } else if (name === "elif" && condition && ifNode) {
    ifNode.branches.push({ line, condition, body: [] });
  } else if (name === "else" && blank && ifNode) {
    ifNode.branches.push({ line, condition: null, body: [] });
  } else if (name === "end" && blank && top) {
    stack.pop();
  } else if (name === "let" && letArgs) {
    body.push({ kind: "let", line, name: letArgs[1], expression: letArgs[2] });
  } else {
    body.push({ kind: "error", line });
  }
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
 * `context` is not modified: `@let` defines its variables in a copy.
 */
export function renderStatements(
  nodes: TemplateNode[],
  context: ExpressionContext,
  renderText: TextRenderer,
): string {
  const output: string[] = [];
  const scope = { ...context, variables: { ...context.variables } };
  new Renderer(renderText, output).render(nodes, scope);
  return output.join("\n");
}

class Renderer {
  private iterations = 0;

  constructor(
    private readonly renderText: TextRenderer,
    private readonly output: string[],
  ) {}

  render(nodes: TemplateNode[], scope: ExpressionContext) {
    for (const node of nodes) {
      switch (node.kind) {
        case "lines":
          this.output.push(
            node.code ? node.lines.join("\n") : this.renderText(node.lines.join("\n"), scope),
          );
          break;
        case "error":
          this.error(node.line);
          break;
        case "let":
          this.attempt(node.line, () => {
            scope.variables[node.name] = evaluateExpression(node.expression, scope);
          });
          break;
        case "if":
          this.renderIf(node, scope);
          break;
        case "for":
          this.renderFor(node, scope);
          break;
      }
    }
  }

  private renderIf(node: IfNode, scope: ExpressionContext) {
    for (const { line, condition, body } of node.branches) {
      // An invalid condition is displayed, and is false.
      const matches =
        condition === null ||
        this.attempt(line, () => isTruthy(evaluateExpression(condition, scope)));
      if (matches) {
        this.render(body, scope);
        return;
      }
    }
  }

  private renderFor(node: ForNode, scope: ExpressionContext) {
    const list = this.attempt(node.line, () => {
      const value = evaluateExpression(node.expression, scope);
      if (!Array.isArray(value)) throw new ExpressionError("A list is expected");
      return value;
    });
    if (!list) return;

    for (const [index, item] of list.entries()) {
      if (++this.iterations > MAX_ITERATIONS) {
        this.error(node.line);
        return;
      }
      const variables = { ...scope.variables, [node.item]: item };
      if (node.index) variables[node.index] = index;
      this.render(node.body, { ...scope, variables });
    }
  }

  /** @returns The result of `action`, or `false` if it fails: then `line` is displayed. */
  private attempt<T>(line: string, action: () => T): T | false {
    try {
      return action();
    } catch (error) {
      if (!(error instanceof ExpressionError)) throw error;
      this.error(line);
      return false;
    }
  }

  /** Displays the statement as text: `@for` becomes `\@for`. */
  private error(line: string) {
    this.output.push(line.replace("@", "\\@"));
  }
}
