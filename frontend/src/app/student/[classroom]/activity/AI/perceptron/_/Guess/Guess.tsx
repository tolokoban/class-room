import { Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { DIGITS } from "../model";
import { useTranslation } from "./translation";

import Styles from "./Guess.module.css";

const $ = Theme.classNames;

export interface GuessProps {
  className?: string;
  /** The digit guessed by the perceptron. */
  guess: number;
  onAnswer(digit: number): void;
}

export function Guess({ className, guess, onAnswer }: GuessProps) {
  const tr = useTranslation();
  return (
    <div className={$.join(className, Styles.guess)}>
      <p>{tr.guess}</p>
      <strong>{guess}</strong>
      <p>{tr.question}</p>
      <div>
        {Array.from({ length: DIGITS }, (_, digit) => (
          <UiButton key={digit} onClick={() => onAnswer(digit)}>
            {`${digit}`}
          </UiButton>
        ))}
      </div>
    </div>
  );
}
