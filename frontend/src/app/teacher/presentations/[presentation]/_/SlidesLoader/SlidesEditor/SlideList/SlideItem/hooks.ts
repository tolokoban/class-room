import React from "react";

import { useConfirm } from "@/components/Confirm";

import { useTranslation } from "./translation";

/**
 * Handlers of a `SlideItem`. The slide scrolls into view when it becomes the selected one:
 * a new slide can be added outside the visible part of the list.
 */
export function useSlideItem(index: number, selected: boolean, onDelete: () => void) {
  const tr = useTranslation();
  const confirm = useConfirm();
  const ref = React.useRef<HTMLLIElement | null>(null);
  React.useEffect(() => {
    if (selected) ref.current?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  return {
    ref,
    askDelete: async () => {
      const confirmed = await confirm({
        content: tr.deleteConfirm$(String(index + 1)),
        labelOK: tr.delete,
        accent: true,
      });
      if (confirmed) onDelete();
    },
  };
}
