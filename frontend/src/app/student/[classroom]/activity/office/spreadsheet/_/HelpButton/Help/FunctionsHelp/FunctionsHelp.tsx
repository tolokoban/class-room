import { IconClose, Theme } from "@tolokoban/ui";

import { Md } from "@/components/Md";
import { UiButton } from "@/components/UiButton";

import { FUNCTION_NAMES } from "../../../Sheet/engine/locale";
import { useFunctionsHelp } from "./hooks";

import Styles from "./FunctionsHelp.module.css";

const $ = Theme.classNames;

export interface FunctionsHelpProps {
  className?: string;
  onClose(): void;
}

/**
 * Full screen help on the functions of the spreadsheet:
 * the list of the functions on the left, the documentation of the selected one on the right.
 * The Escape key closes it.
 */
export function FunctionsHelp({ className, onClose }: FunctionsHelpProps) {
  const { tr, locale, selected, setSelected } = useFunctionsHelp(onClose);
  return (
    <div className={$.join(className, Styles.functionsHelp)}>
      <header>
        <h1>{tr.title}</h1>
        <UiButton variant="text" icon={IconClose} onClick={onClose}>
          {tr.close}
        </UiButton>
      </header>
      <nav>
        {FUNCTION_NAMES.map((fn) => (
          <button
            key={fn}
            type="button"
            data-selected={fn === selected}
            onClick={() => setSelected(fn)}
          >
            {locale.functions[fn]}
          </button>
        ))}
      </nav>
      <main>
        <h2>{locale.functions[selected]}</h2>
        <Md value={tr[selected]} />
      </main>
    </div>
  );
}
