import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../../translation";
import { usePauseCode } from "./hooks";

import Styles from "./PauseCodeForm.module.css";

const $ = Theme.classNames;

export interface PauseCodeFormProps {
  className?: string;
}

/**
 * The field of the 4-digit pause code. A wrong code disables it for 10 seconds.
 */
export function PauseCodeForm({ className }: PauseCodeFormProps) {
  const tr = useTranslation();
  const pause = usePauseCode();

  return (
    <form className={$.join(className, Styles.pauseCodeForm)} onSubmit={pause.handleSubmit}>
      <p>{tr.pauseAskTeacher}</p>
      <input
        inputMode="numeric"
        autoComplete="off"
        maxLength={4}
        aria-label={tr.pauseCode}
        placeholder="0000"
        disabled={pause.wait > 0}
        value={pause.code}
        onChange={(event) => pause.setCode(event.target.value.replace(/\D/g, ""))}
      />
      {pause.wait > 0 && <p className={Styles.error}>{tr.pauseWrongCode$(`${pause.wait}`)}</p>}
      <button type="submit" disabled={pause.wait > 0 || pause.code.length !== 4}>
        {tr.pauseBack}
      </button>
    </form>
  );
}
