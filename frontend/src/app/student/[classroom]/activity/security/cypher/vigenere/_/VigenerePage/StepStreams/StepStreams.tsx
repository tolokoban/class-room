import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../translation";
import type { PageState } from "../hooks";
import { StepLayout } from "../StepLayout";
import { useStepStreams } from "./hooks";
import { StreamRow } from "./StreamRow";
import { Md } from "@/components/Md";

import Styles from "./StepStreams.module.css";

const $ = Theme.classNames;

export interface StepStreamsProps {
  className?: string;
  page: PageState;
}

/**
 * Step 3: explanations, one row per letter of the key (input, most frequent letter, "Plus..."),
 * and a congratulation message once the key is found.
 * Focusing an input highlights its stream in the encoded text.
 */
export function StepStreams({ className, page }: StepStreamsProps) {
  const tr = useTranslation();
  const { keyLength: m, letters, solved, handlePrevious, handleLetter } = useStepStreams(page);
  return (
    <StepLayout
      className={$.join(className, Styles.stepStreams)}
      step={3}
      title={tr.step3Title}
      onPrevious={handlePrevious}
    >
      {/* The key length is given twice: a placeholder is replaced only once in a translation. */}
      <Md
        value={tr.step3$(`${m}`, `${m}`, `${1 + m}`, `${1 + 2 * m}`, `${2 + m}`, `${2 + 2 * m}`)}
      />
      <p>{tr.step3How}</p>
      {page.streams.map((stream, index) => (
        <StreamRow
          key={index}
          index={index}
          stream={stream}
          letter={letters[index]}
          onChange={(value) => handleLetter(index, value)}
          onFocus={() => page.setFocusedIndex(index)}
          onBlur={() => page.setFocusedIndex(null)}
        />
      ))}
      {solved && (
        <div className={Styles.success}>
          <p>{tr.success$(page.state?.key ?? "")}</p>
          <blockquote>{page.sourceText}</blockquote>
          <p>
            <b>{tr.source}</b> {page.source}
          </p>
        </div>
      )}
    </StepLayout>
  );
}
