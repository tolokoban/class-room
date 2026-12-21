import { Theme, ViewButton, ViewButtonProps } from "@tolokoban/ui";

import ButtonStyles from "@/styles/button.module.css";

const $ = Theme.classNames;

export type UiButtonProps = ViewButtonProps;

/**
 * `<ViewButton>` whose color depends on the background it is put on, unless `color` is set:
 * `primary` on a neutral background, `secondary` on a primary background
 * (see `--theme-color-action` in `src/index.css`).
 */
export function UiButton(props: UiButtonProps) {
  const { className, color, variant } = props;
  const contextual = !color && variant !== "text";
  return (
    <ViewButton {...props} className={$.join(className, contextual && ButtonStyles.contextual)} />
  );
}
