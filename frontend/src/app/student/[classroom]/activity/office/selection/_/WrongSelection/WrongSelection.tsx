import { useLangValue } from "@tolokoban/react-state";
import { Theme, ViewDialog } from "@tolokoban/ui";

import { FILES } from "../files";
import { type SelectionHint } from "../hint";
import { useTranslation } from "./translation";
import { MultiLang } from "@/utils/multilang";

const $ = Theme.classNames;

export interface WrongSelectionProps {
  className?: string;
  hint: SelectionHint;
  onClose(): void;
}

/** Tells the student that the selection is wrong, with a hint about one file. */
export function WrongSelection({ className, hint, onClose }: WrongSelectionProps) {
  const tr = useTranslation();
  const lang = useLangValue();
  const { name, extension } = FILES[hint.file];
  const fileName = `${MultiLang.get(name, lang)}.${extension}`;
  return (
    <ViewDialog
      className={$.join(className)}
      title={tr.title}
      buttonValidate={{ children: tr.retry, onClick: onClose }}
    >
      <p>{tr.wrong}</p>
      <p>{hint.missing ? tr.missing$(fileName) : tr.extra$(fileName)}</p>
    </ViewDialog>
  );
}
