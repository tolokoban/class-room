import { Theme } from "@tolokoban/ui";

import { UiButton } from "@/components/UiButton";

import { useTranslation } from "../translation";
import { CipherSearch } from "./CipherSearch";
import { CipherText } from "./CipherText";
import { DivisorsBox } from "./DivisorsBox";
import { useVigenerePage } from "./hooks";
import { StepDistances } from "./StepDistances";
import { StepGroups } from "./StepGroups";
import { StepIntro } from "./StepIntro";
import { StepStreams } from "./StepStreams";
import { Toast } from "./Toast";

import Styles from "./VigenerePage.module.css";

const $ = Theme.classNames;

export interface VigenerePageProps {
  className?: string;
}

/**
 * Whole page of the activity: a text on the left, the current step on the right.
 * Step 0 (introduction): the fable is encrypted with a key typed by the student, with an animation.
 * Step 1: highlight repeated groups. Step 2: distances and divisors, guess of the key length.
 * Step 3: one key letter per stream, until the text is decoded.
 */
export function VigenerePage({ className }: VigenerePageProps) {
  const tr = useTranslation();
  const page = useVigenerePage();
  const { state, view, selection, search } = page;
  const selectable = state?.step === 1;
  return (
    <div className={$.join(className, Styles.vigenerePage)}>
      <header>
        <h1>
          <div>{tr.title}</div>
          <UiButton onClick={() => void page.restart()}>{tr.restart}</UiButton>
        </h1>
      </header>
      {state ? (
        <main>
          <div className={Styles.text}>
            {selectable && (
              <CipherSearch
                value={search.value}
                count={search.matches.length}
                onChange={search.setValue}
              />
            )}
            <CipherText
              cipher={view.text}
              infos={view.infos}
              decoded={view.decoded}
              focused={view.focused}
              anchor={selectable ? selection.anchor : null}
              matches={search.matches}
              matchLength={search.value.length}
              onClick={selectable ? selection.handleClick : undefined}
              onDrag={selectable ? selection.handleDrag : undefined}
            />
          </div>
          <aside>
            {state.step === 0 && <StepIntro page={page} />}
            {state.step === 1 && <StepGroups page={page} />}
            {state.step === 2 && <StepDistances page={page} />}
            {state.step === 3 && <StepStreams page={page} />}
          </aside>
        </main>
      ) : (
        <main className={Styles.loading}>{tr.loading}</main>
      )}
      {/* Bottom left corner: the divisors of the hovered group above the toast. */}
      <div className={Styles.corner}>
        {page.hovered && <DivisorsBox info={page.hovered} />}
        {selection.toast && (
          <Toast
            key={selection.toast.id}
            type={selection.toast.type}
            text={selection.toast.text}
            onClose={selection.closeToast}
          />
        )}
      </div>
    </div>
  );
}
