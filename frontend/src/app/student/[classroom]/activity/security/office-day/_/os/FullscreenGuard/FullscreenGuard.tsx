import { Theme } from "@tolokoban/ui";

import { useRuntime } from "../../context";
import { useTranslation } from "../../translation";
import { enterFullscreen } from "@/utils/fullscreen";

import Overlay from "../overlay.module.css";
import Styles from "./FullscreenGuard.module.css";

const $ = Theme.classNames;

export interface FullscreenGuardProps {
  className?: string;
}

/**
 * Covers the fake OS when the student has left fullscreen: the day is paused
 * (and the teacher warned) until they go back to fullscreen.
 */
export function FullscreenGuard({ className }: FullscreenGuardProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  if (!runtime.fullscreenSupported || !runtime.result?.outOfFullscreen) return null;

  return (
    <div className={$.join(className, Overlay.overlay, Styles.fullscreenGuard)}>
      <section className={Overlay.dialog}>
        <header>{tr.fullscreenTitle}</header>
        <p>{tr.fullscreenText}</p>
        <button type="button" onClick={() => void enterFullscreen()}>
          {tr.fullscreenBack}
        </button>
      </section>
    </div>
  );
}
