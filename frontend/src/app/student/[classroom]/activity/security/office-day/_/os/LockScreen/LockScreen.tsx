import { Theme } from "@tolokoban/ui";

import { useRuntime } from "../../context";
import { useTranslation } from "../../translation";
import { useUnlock } from "./hooks";

import Overlay from "../overlay.module.css";
import Styles from "./LockScreen.module.css";

const $ = Theme.classNames;

export interface LockScreenProps {
  className?: string;
}

/**
 * The lock screen: the session is open again with the password.
 */
export function LockScreen({ className }: LockScreenProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const unlock = useUnlock();

  return (
    <div className={$.join(className, Overlay.overlay, Styles.lockScreen)}>
      <div className={Styles.clock}>{runtime.clockText}</div>
      <form onSubmit={unlock.handleSubmit}>
        <div className={Styles.avatar}>CD</div>
        <strong>{runtime.me.name}</strong>
        <input
          type="password"
          autoFocus
          aria-label={tr.password}
          placeholder={tr.password}
          value={unlock.password}
          onChange={(event) => unlock.setPassword(event.target.value)}
        />
        {unlock.error && <p>{tr.wrongPassword}</p>}
        <button type="submit">{tr.unlock}</button>
      </form>
    </div>
  );
}
