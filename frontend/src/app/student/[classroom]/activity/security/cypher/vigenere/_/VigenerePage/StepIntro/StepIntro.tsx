import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../translation";
import type { PageState } from "../hooks";
import { StepLayout } from "../StepLayout";
import { IntroDone } from "./IntroDone";
import { IntroKey } from "./IntroKey";
import { IntroStream } from "./IntroStream";

import Styles from "./StepIntro.module.css";

const $ = Theme.classNames;

export interface StepIntroProps {
  className?: string;
  page: PageState;
}

/**
 * Introduction (step 0): how the Vigenère cipher encrypts a text.
 * The student types a key of 3 letters, then each stream of the fable is shifted with an animation,
 * and "Commencer" goes to step 1.
 */
export function StepIntro({ className, page }: StepIntroProps) {
  const tr = useTranslation();
  const { intro } = page;
  return (
    <StepLayout className={$.join(className, Styles.stepIntro)} step={0} title={tr.introTitle}>
      <p>{tr.intro}</p>
      {!intro.encrypted && (
        <IntroKey value={intro.key} onChange={intro.setKey} onEncrypt={intro.handleEncrypt} />
      )}
      {intro.encrypted && !intro.progress.done && (
        <IntroStream
          introKey={intro.key}
          progress={intro.progress}
          animating={intro.animating}
          onContinue={intro.handleContinue}
        />
      )}
      {intro.progress.done && (
        <IntroDone introKey={intro.key} onStart={() => page.update({ step: 1 })} />
      )}
    </StepLayout>
  );
}
