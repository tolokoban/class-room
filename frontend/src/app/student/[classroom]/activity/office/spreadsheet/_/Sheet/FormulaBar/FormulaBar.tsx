import { Theme } from "@tolokoban/ui";

import { Autocomplete } from "../Autocomplete";
import { type SheetController } from "../hooks";
import { handleEditorBlur, handleEditorKey } from "../keyboard";
import { useFormulaBar } from "./hooks";
import { MergeButton } from "./MergeButton";

import Styles from "./FormulaBar.module.css";

const $ = Theme.classNames;

export interface FormulaBarProps {
  className?: string;
  sheet: SheetController;
  /**
   * Replace the formula of the active cell with a message inviting to guess it.
   * A teacher can click on the message to reveal the formula.
   */
  hideFormulas?: boolean;
}

/**
 * Name of the active cell, followed by its content (the formula, not its value),
 * and the button to merge cells (only if the sheet can be modified).
 */
export function FormulaBar({ className, sheet, hideFormulas = false }: FormulaBarProps) {
  const { tr, autocomplete, hidden, canReveal, handleReveal } = useFormulaBar(sheet, hideFormulas);
  return (
    <div className={$.join(className, Styles.formulaBar)}>
      <div>{sheet.activeKey}</div>
      <i>fx</i>
      <div className={Styles.input}>
        {hidden && (
          <div
            className={$.join(Styles.hidden, canReveal && Styles.revealable)}
            title={canReveal ? tr.revealFormula : undefined}
            onClick={handleReveal}
          >
            {tr.guessFormula}
          </div>
        )}
        <input
          ref={autocomplete.ref}
          type="text"
          aria-label={tr.formula}
          spellCheck={false}
          autoComplete="off"
          readOnly={sheet.readOnly}
          value={hidden ? "" : sheet.activeText}
          onFocus={(evt) => {
            if (!sheet.edit) sheet.editActive(null, false);
            autocomplete.handleFocus(evt);
          }}
          onSelect={autocomplete.handleSelect}
          onChange={autocomplete.handleChange}
          onKeyDown={(evt) => autocomplete.handleKeyDown(evt) || handleEditorKey(evt, sheet)}
          onBlur={(evt) => {
            autocomplete.handleBlur();
            handleEditorBlur(evt, sheet);
          }}
        />
        <Autocomplete autocomplete={autocomplete} locale={sheet.locale} />
      </div>
      {!sheet.readOnly && <MergeButton sheet={sheet} />}
    </div>
  );
}
