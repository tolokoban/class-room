import { Theme } from "@tolokoban/ui";

import { INTRO_KEY_LENGTH, type IntroProgress, shiftOfKeyLetter } from "../../../intro";
import { useTranslation } from "../../../translation";
import { Md } from "@/components/Md";
import { UiButton } from "@/components/UiButton";

import Styles from "./IntroStream.module.css";

const $ = Theme.classNames;

export interface IntroStreamProps {
  className?: string;
  /** The key typed by the student (`key` is reserved by React). */
  introKey: string;
  progress: IntroProgress;
  /** `true` while the letters of the stream are being shifted. */
  animating: boolean;
  onContinue(): void;
}

/**
 * Explanation of the stream being encrypted (a Caesar cipher on one letter every three),
 * then "Continuer" to start the animation, or the progress of the animation.
 */
export function IntroStream({
  className,
  introKey,
  progress,
  animating,
  onContinue,
}: IntroStreamProps) {
  const tr = useTranslation();
  const { stream, shift } = progress;
  const letter = introKey[stream];
  const total = shiftOfKeyLetter(letter);
  const n = INTRO_KEY_LENGTH;
  return (
    <div className={$.join(className, Styles.introStream)}>
      <Md
        value={tr.introStream$(
          `${stream + 1}`,
          `${stream + 1 + n}`,
          `${stream + 1 + 2 * n}`,
          `${stream + 1}`,
          letter,
        )}
      />
      <p>{tr.introShift$(letter, `${total}`, `${total}`)}</p>
      {animating ? (
        <p className={Styles.progress}>{tr.introShifting$(`${shift}`, `${total}`)}</p>
      ) : (
        <div className={Styles.actions}>
          <UiButton onClick={onContinue}>{tr.introContinue}</UiButton>
        </div>
      )}
    </div>
  );
}
