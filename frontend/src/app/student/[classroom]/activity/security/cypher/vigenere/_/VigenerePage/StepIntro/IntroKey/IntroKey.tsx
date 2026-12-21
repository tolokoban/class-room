import { Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { isValidIntroKey } from "../../../intro";
import { useTranslation } from "../../../translation";

import Styles from "./IntroKey.module.css";

const $ = Theme.classNames;

export interface IntroKeyProps {
  className?: string;
  /** The key typed so far (only uppercase letters). */
  value: string;
  onChange(value: string): void;
  /** Called by "Encrypter", only when the key has 3 letters. */
  onEncrypt(): void;
}

/** Explanation of the key, an input for a key of 3 letters, and the "Encrypter" button. */
export function IntroKey({ className, value, onChange, onEncrypt }: IntroKeyProps) {
  const tr = useTranslation();
  return (
    <div className={$.join(className, Styles.introKey)}>
      <p>{tr.introKey}</p>
      <label>
        <span>{tr.introKeyLabel}</span>
        <input
          value={value}
          maxLength={4}
          spellCheck={false}
          autoComplete="off"
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && onEncrypt()}
        />
        <UiButton enabled={isValidIntroKey(value)} onClick={onEncrypt}>
          {tr.encrypt}
        </UiButton>
      </label>
    </div>
  );
}
