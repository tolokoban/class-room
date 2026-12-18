import { DefaultHeadingStyle, HeadingStyle } from "@/components/ViewSlide";

/** Change one attribute of the style of a title: `undefined` restores its default value. */
export type SetHeadingAttribute = <Key extends keyof HeadingStyle>(
  key: Key,
  value: HeadingStyle[Key] | undefined,
) => void;

/** Properties of the groups of fields of `<HeadingEditor>`. */
export interface HeadingFieldsProps {
  className?: string;
  /** Style of the title: only the attributes chosen by the user. */
  value: HeadingStyle;
  /** Values of the attributes that are not in `value`. */
  defaults: DefaultHeadingStyle;
  onChange: SetHeadingAttribute;
}
