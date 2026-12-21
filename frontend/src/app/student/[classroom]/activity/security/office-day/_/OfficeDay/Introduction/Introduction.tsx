import { Theme } from "@tolokoban/ui";

import { Md } from "@/components/Md";
import { UiButton } from "@/components/UiButton";
import { useRuntime, useText } from "../../context";
import { useTranslation } from "../../translation";
import { OS_KINDS } from "../../types";
import { OsCard } from "./OsCard";
import { useStartHandler } from "./hooks";

import Styles from "./Introduction.module.css";

const $ = Theme.classNames;

export interface IntroductionProps {
  className?: string;
  onResults?(): void;
}

/**
 * First page of the day: the introduction (goal and how to play), and the choice of the OS.
 * Choosing the OS switches to fullscreen and starts the day.
 */
export function Introduction({ className, onResults }: IntroductionProps) {
  const tr = useTranslation();
  const t = useText();
  const runtime = useRuntime();
  const handleStart = useStartHandler();
  const isTeacher = runtime.identity.nickname === "teacher";

  return (
    <div className={$.join(className, Styles.introduction)}>
      <article>
        {isTeacher && (
          <div className={Styles.teacher}>
            <span>{tr.teacherPreview}</span>
            {onResults && <UiButton onClick={onResults}>{tr.results}</UiButton>}
          </div>
        )}
        <Md value={t(runtime.scenario.introduction)} />
        <h2>{tr.chooseOs}</h2>
        <p>{tr.chooseOsHint}</p>
        <div className={Styles.cards}>
          {OS_KINDS.map((os) => (
            <OsCard key={os} os={os} onClick={() => void handleStart(os)} />
          ))}
        </div>
      </article>
    </div>
  );
}
