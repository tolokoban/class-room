import { IconAdd, IconPause, IconPlay, IconReset, Theme, ViewInputNumber } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";
import { WrittenTimer } from "@/components/WrittenTimer";
import { WrittenRef, WrittenTimer as WrittenTimerData } from "@/service/calls/written";

import { useTimerPanel } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./TimerPanel.module.css";

const $ = Theme.classNames;

export interface TimerPanelProps {
  className?: string;
  writtenRef: WrittenRef;
  timer: WrittenTimerData;
  /** UNIX timestamp (seconds) of the server when `timer` has been fetched. */
  now: number;
  /** Default duration of the exercise, in minutes. */
  duration: number;
}

/**
 * The timer of a written production, with the buttons to control it.
 */
export function TimerPanel({ className, writtenRef, timer, now, duration }: TimerPanelProps) {
  const tr = useTranslation();
  const panel = useTimerPanel(writtenRef, duration);
  const { state } = timer;

  return (
    <section className={$.join(className, Styles.timerPanel)}>
      <WrittenTimer timer={timer} now={now} />
      <footer>
        {state === "idle" && panel.isCurrent === false && (
          <span title={tr.launchTooltip}>
            <UiButton icon={IconPlay} waiting={panel.isLaunching} onClick={panel.launch}>
              {tr.launch}
            </UiButton>
          </span>
        )}
        {state === "idle" && panel.isCurrent === true && (
          <div>
            <ViewInputNumber
              label={tr.duration}
              min={1}
              max={1440}
              value={panel.duration}
              onChange={panel.setDuration}
            />
            <UiButton icon={IconPlay} waiting={panel.isPending} onClick={panel.start}>
              {tr.start}
            </UiButton>
          </div>
        )}
        {state === "running" && (
          <UiButton icon={IconPause} waiting={panel.isPending} onClick={panel.pause}>
            {tr.pause}
          </UiButton>
        )}
        {state === "paused" && (
          <UiButton icon={IconPlay} waiting={panel.isPending} onClick={panel.resume}>
            {tr.resume}
          </UiButton>
        )}
        {state !== "idle" && (
          <div>
            <ViewInputNumber
              label={tr.minutes}
              min={1}
              max={600}
              value={panel.minutes}
              onChange={panel.setMinutes}
            />
            <UiButton icon={IconAdd} waiting={panel.isPending} onClick={panel.add}>
              {tr.add}
            </UiButton>
          </div>
        )}
        {state !== "idle" && (
          <UiButton
            variant="text"
            color="error"
            icon={IconReset}
            waiting={panel.isPending}
            onClick={panel.reset}
          >
            {tr.reset}
          </UiButton>
        )}
      </footer>
    </section>
  );
}
