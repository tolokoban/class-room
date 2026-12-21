import { useConfirm } from "@/components/Confirm";
import { HeadingsStyle } from "@/components/ViewSlide";

import { addStyleClass, removeStyleClass, toClassItem } from "../../../classes";
import { ClassItem } from "../../../layers";
import { useTranslation } from "./translation";

/** Handlers of `ClassList`: the creation of a class (that selects it), and its deletion. */
export function useClassList(
  onSelect: (item: ClassItem) => void,
  onChange: (update: (style: HeadingsStyle) => HeadingsStyle) => void,
) {
  const tr = useTranslation();
  const confirm = useConfirm();

  return {
    add: (name: string) => {
      onChange((style) => addStyleClass(style, name));
      onSelect(toClassItem(name));
    },
    remove: async (name: string) => {
      const confirmed = await confirm({
        content: tr.deleteConfirm$(name),
        labelOK: tr.delete,
        accent: true,
      });
      if (confirmed) onChange((style) => removeStyleClass(style, name));
    },
  };
}
