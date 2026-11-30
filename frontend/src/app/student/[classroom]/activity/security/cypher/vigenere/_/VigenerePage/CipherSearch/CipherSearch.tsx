import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../translation";

import Styles from "./CipherSearch.module.css";

const $ = Theme.classNames;

export interface CipherSearchProps {
  className?: string;
  /** The searched letters (only uppercase letters). */
  value: string;
  /** Number of places where `value` appears in the encoded text. */
  count: number;
  onChange(value: string): void;
}

/** An input to search letters in the encoded text (step 1), with the number of matches. */
export function CipherSearch({ className, value, count, onChange }: CipherSearchProps) {
  const tr = useTranslation();
  return (
    <div className={$.join(className, Styles.cipherSearch)}>
      <input
        type="search"
        value={value}
        placeholder={tr.searchPlaceholder}
        aria-label={tr.searchPlaceholder}
        spellCheck={false}
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
      />
      {value && <span>{tr.searchCount$(`${count}`)}</span>}
    </div>
  );
}
