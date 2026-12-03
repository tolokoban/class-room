import { IconPause, Theme } from "@tolokoban/ui";

import { useRuntime } from "../../context";
import { useTranslation } from "../../translation";
import { usePauseWindowDrag } from "./hooks";
import { PauseCodeForm } from "./PauseCodeForm";
import { PauseCountdown } from "./PauseCountdown";

import Styles from "./PauseWindow.module.css";

const $ = Theme.classNames;

export interface PauseWindowProps {
  className?: string;
}

/**
 * The Pause window: the student must stand up and ask the teacher for the pause code.
 * Without a teacher (temporary access, teacher's preview), a countdown replaces the code.
 * It looks like the other windows, but it can't be closed nor minimized, and it stays in front
 * of them. The rest of the OS still works (to lock the session before leaving, for example);
 * the day is frozen until the right code is typed.
 */
export function PauseWindow({ className }: PauseWindowProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const drag = usePauseWindowDrag();

  return (
    <section className={$.join(className, Styles.pauseWindow)} style={drag.style}>
      <header onPointerDown={drag.handlePointerDown}>
        <IconPause />
        <span>{tr.pauseTitle}</span>
      </header>
      <div>{runtime.identity.canAskTeacher ? <PauseCodeForm /> : <PauseCountdown />}</div>
    </section>
  );
}
