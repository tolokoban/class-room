import { IconHelp, Theme, ViewFloatingButton } from "@tolokoban/ui";

import { useTranslation } from "../translation";
import { usePigpen, useShowKey } from "./hooks";
import { PigpenSymbol } from "./PigpenSymbol";

import Styles from "./PigpenPage.module.css";

const $ = Theme.classNames;

export interface PigpenPageProps {
  className?: string;
}

/**
 * Whole page of the activity: the plain text on the left, its pigpen symbols on the right.
 * The help button of the header shows the key of the cipher in a modal.
 */
export function PigpenPage({ className }: PigpenPageProps) {
  const tr = useTranslation();
  const { ref, text, letters, handleChange } = usePigpen();
  const showKey = useShowKey();
  return (
    <div className={$.join(className, Styles.pigpenPage)}>
      <header>
        <h1>{tr.title}</h1>
        <ViewFloatingButton size="S" icon={IconHelp} onClick={showKey} />
      </header>
      <main>
        <section>
          <h2>{tr.plainText}</h2>
          <textarea
            ref={ref}
            value={text}
            onChange={handleChange}
            placeholder={tr.placeholder}
            spellCheck={false}
            autoFocus
          />
        </section>
        <section>
          <h2>{tr.encodedText}</h2>
          <div>
            {letters.map((letter, index) => (
              <PigpenSymbol key={index} letter={letter} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
