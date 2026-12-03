import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../translation";
import { type CalculatorKey, OPERATOR_SYMBOLS } from "./calculator";
import { useCalculator } from "./hooks";

import App from "../app.module.css";
import Styles from "./CalculatorApp.module.css";

const $ = Theme.classNames;

/** The keys of the calculator, row by row. */
const ROWS: CalculatorKey[][] = [
  ["C", "back", "/", "*"],
  ["7", "8", "9", "-"],
  ["4", "5", "6", "+"],
  ["1", "2", "3", "="],
  ["0", "."],
];

export interface CalculatorAppProps {
  className?: string;
}

/**
 * A simple calculator (+, −, ×, ÷), to compute the prices. It also works with the keyboard.
 */
export function CalculatorApp({ className }: CalculatorAppProps) {
  const tr = useTranslation();
  const c = useCalculator();
  const label = (key: CalculatorKey) => {
    if (key === "back") return "⌫";
    if (key === "+" || key === "-" || key === "*" || key === "/") return OPERATOR_SYMBOLS[key];
    return key;
  };

  return (
    <div
      ref={c.ref}
      tabIndex={0}
      className={$.join(className, App.app, Styles.calculatorApp)}
      onKeyDown={c.handleKeyDown}
    >
      <output>
        <small>{c.pending}</small>
        <strong>{c.error ? tr.calculatorError : c.display}</strong>
      </output>
      <div className={Styles.keys}>
        {ROWS.flat().map((key) => (
          <button
            key={key}
            type="button"
            tabIndex={-1}
            aria-label={
              key === "back" ? tr.calculatorBackspace : key === "C" ? tr.calculatorClear : undefined
            }
            className={$.join(Styles[keyClass(key)])}
            onClick={() => c.press(key)}
          >
            {label(key)}
          </button>
        ))}
      </div>
    </div>
  );
}

function keyClass(key: CalculatorKey): string {
  if (key === "=") return "equals";
  if (key === "0") return "zero";
  if (key === "C" || key === "back") return "function";
  if (key === "+" || key === "-" || key === "*" || key === "/") return "operator";
  return "digit";
}
