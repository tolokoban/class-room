import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../../translation";
import { Md } from "@/components/Md";
import { UiButton } from "@/components/UiButton";

import Styles from "./IntroDone.module.css";

const $ = Theme.classNames;

export interface IntroDoneProps {
  className?: string;
  /** The key typed by the student (`key` is reserved by React). */
  introKey: string;
  /** "Commencer": go to step 1. */
  onStart(): void;
}

/** End of the introduction: what we have seen, "À vous de jouer maintenant !" and "Commencer". */
export function IntroDone({ className, introKey, onStart }: IntroDoneProps) {
  const tr = useTranslation();
  return (
    <div className={$.join(className, Styles.introDone)}>
      <Md value={tr.introDone$(introKey)} />
      <h3>{tr.introYourTurn}</h3>
      <p>{tr.introYourTurnHow}</p>
      <div>
        <UiButton onClick={onStart}>{tr.start}</UiButton>
      </div>
    </div>
  );
}
