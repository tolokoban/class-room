import { Theme, ViewInputFile, ViewInputFileProps } from "@tolokoban/ui";

import ButtonStyles from "@/styles/button.module.css";

const $ = Theme.classNames;

export type UiInputFileProps = ViewInputFileProps;

/**
 * `<ViewInputFile>` whose button color depends on the background it is put on, unless `color` is set
 * (same rule as `<UiButton>`).
 */
export function UiInputFile(props: UiInputFileProps) {
  const { className, color, variant } = props;
  const contextual = !color && variant !== "text";
  return (
    <ViewInputFile
      {...props}
      className={$.join(className, contextual && ButtonStyles.contextual)}
    />
  );
}
