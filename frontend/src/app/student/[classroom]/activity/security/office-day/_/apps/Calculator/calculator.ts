export type Operator = "+" | "-" | "*" | "/";

/** A key of the calculator: a digit, ".", an operator, "=", "C" (clear) or "back". */
export type CalculatorKey =
  | "0"
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "."
  | Operator
  | "="
  | "C"
  | "back";

export interface CalculatorState {
  /** What the screen shows (the number being typed, or the last result). */
  display: string;
  /** The left operand, waiting for the right one. */
  stored: number | null;
  operator: Operator | null;
  /** The next digit starts a new number (after an operator or "="). */
  fresh: boolean;
  /** A division by zero: the screen shows an error until the next key. */
  error: boolean;
}

/** Maximum number of characters typed for a number. */
const MAX_LENGTH = 15;

export const INITIAL_STATE: CalculatorState = {
  display: "0",
  stored: null,
  operator: null,
  fresh: true,
  error: false,
};

/**
 * A simple calculator, like a pocket one: each operator computes the pending operation
 * (no priority: 2 + 3 × 4 = 20).
 * @returns The state after pressing `key`.
 */
export function pressKey(state: CalculatorState, key: CalculatorKey): CalculatorState {
  const current = state.error ? INITIAL_STATE : state;
  if (key === "C") return INITIAL_STATE;
  if (key === "back") return backspace(current);
  if (key === ".") return typeDot(current);
  if (key === "=") return equals(current);
  if (isOperator(key)) return typeOperator(current, key);
  return typeDigit(current, key);
}

/** @returns The text of the pending operation ("12 ×"), or "" if there's none. */
export function pendingText(state: CalculatorState): string {
  if (state.stored === null || !state.operator) return "";

  return `${formatNumber(state.stored)} ${OPERATOR_SYMBOLS[state.operator]}`;
}

export const OPERATOR_SYMBOLS: Record<Operator, string> = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
};

/** @returns The key of a keyboard event (`,` is the decimal separator too), or `null`. */
export function keyFromKeyboard(key: string): CalculatorKey | null {
  if (/^\d$/.test(key)) return key as CalculatorKey;
  if (key === "." || key === ",") return ".";
  if (key === "+" || key === "-" || key === "*" || key === "/") return key;
  if (key === "x" || key === "X") return "*";
  if (key === "=" || key === "Enter") return "=";
  if (key === "Escape" || key === "Delete") return "C";
  if (key === "Backspace") return "back";
  return null;
}

function isOperator(key: string): key is Operator {
  return key === "+" || key === "-" || key === "*" || key === "/";
}

function typeDigit(state: CalculatorState, digit: string): CalculatorState {
  if (state.fresh) return { ...state, display: digit, fresh: false };
  if (state.display.length >= MAX_LENGTH) return state;

  return { ...state, display: state.display === "0" ? digit : `${state.display}${digit}` };
}

function typeDot(state: CalculatorState): CalculatorState {
  if (state.fresh) return { ...state, display: "0.", fresh: false };
  if (state.display.includes(".")) return state;

  return { ...state, display: `${state.display}.` };
}

function backspace(state: CalculatorState): CalculatorState {
  if (state.fresh) return state;

  const display = state.display.slice(0, -1);
  return { ...state, display: display === "" || display === "-" ? "0" : display };
}

function typeOperator(state: CalculatorState, operator: Operator): CalculatorState {
  if (state.operator && state.stored !== null && !state.fresh) {
    const result = compute(state.stored, state.operator, Number(state.display));
    if (result === null) return errorState();

    return { display: formatNumber(result), stored: result, operator, fresh: true, error: false };
  }
  return { ...state, stored: Number(state.display), operator, fresh: true };
}

function equals(state: CalculatorState): CalculatorState {
  if (!state.operator || state.stored === null) return { ...state, fresh: true };

  const result = compute(state.stored, state.operator, Number(state.display));
  if (result === null) return errorState();

  return { display: formatNumber(result), stored: null, operator: null, fresh: true, error: false };
}

/** @returns The result, or `null` for a division by zero. */
function compute(a: number, operator: Operator, b: number): number | null {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? null : a / b;
  }
}

function errorState(): CalculatorState {
  return { ...INITIAL_STATE, error: true };
}

/**
 * @returns The number as displayed: rounded to 12 significant digits,
 * so that 0.1 + 0.2 shows 0.3 (and not 0.30000000000000004).
 */
export function formatNumber(value: number): string {
  return `${Number.parseFloat(value.toPrecision(12))}`;
}
