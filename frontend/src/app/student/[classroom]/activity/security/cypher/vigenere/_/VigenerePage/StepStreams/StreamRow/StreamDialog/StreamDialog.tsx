import { Theme, ViewDialog } from "@tolokoban/ui";

import { FrequencyList } from "../../../../../../monoalphabet/_/MonoalphabetPage/FrequencyTabs/FrequencyList";
import { useTranslation } from "../../../../translation";
import type { StreamInfo } from "../../../types";

import Styles from "./StreamDialog.module.css";

const $ = Theme.classNames;

export interface StreamDialogProps {
  className?: string;
  /** Index of the stream (0 for the first letter of the key). */
  index: number;
  stream: StreamInfo;
  onClose(): void;
}

/**
 * Modal with the occurrences of each letter of a stream (same look as in the monoalphabet activity),
 * and why they help to find the letter of the key.
 */
export function StreamDialog({ className, index, stream, onClose }: StreamDialogProps) {
  const tr = useTranslation();
  return (
    <ViewDialog
      className={$.join(className, Styles.streamDialog)}
      title={tr.streamTitle$(`${index + 1}`)}
      buttonValidate={{ children: tr.close, onClick: onClose }}
    >
      <p>{tr.streamHelp}</p>
      <FrequencyList
        frequencies={stream.frequencies}
        state={{ guesses: {}, selected: stream.mostFrequent }}
      />
    </ViewDialog>
  );
}
