import React from "react";

import { useServiceWrittenList } from "@/service/hooks/written";

/**
 * The written productions of the teacher, and the one being edited.
 * The selection is reset each time `initial` changes.
 */
export function useWrittenManager(initial: number | null) {
  const list = useServiceWrittenList();
  /** ID of the written production being edited, or `null` for a new one. */
  const [selected, setSelected] = React.useState<number | null>(initial);
  React.useEffect(() => setSelected(initial), [initial]);
  const item = list.data?.find((written) => written.id === selected);

  return {
    ...list,
    selected: item ? selected : null,
    item,
    select: setSelected,
    /** Changes when another written production is selected, to reset the editor. */
    editorKey: item ? `${item.id}` : "new",
  };
}
