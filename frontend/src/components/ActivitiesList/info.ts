import { isRoutePath } from "@/app/types";
import { useServiceWrittenList } from "@/service/hooks/written";

import { INFOS } from "./activities";

const RX_WRITTEN = /^written\/(\d+)$/;

export interface ActivityInfo {
  /**
   * - `none`: there is no activity (the code is empty);
   * - `missing`: the activity does not exist anymore.
   */
  status: "none" | "loading" | "missing" | "ok";
  /** The code itself if the activity has no title, or if it is missing. */
  title: string;
}

/**
 * Title of an activity from its code (`AI/RAG`), even if it is a written production
 * of the current teacher (`written/12`), and check if it still exists.
 */
export function useActivityInfo(code: string): ActivityInfo {
  const written = useServiceWrittenList();
  if (code === "") return { status: "none", title: "" };

  const match = RX_WRITTEN.exec(code);
  if (match) {
    const item = written.data?.find(({ id }) => id === Number(match[1]));
    if (item) return { status: "ok", title: item.name };
    return { status: written.data ? "missing" : "loading", title: code };
  }
  if (!isRoutePath(`/student/[classroom]/activity/${code}`)) {
    return { status: "missing", title: code };
  }
  return { status: "ok", title: INFOS[code]?.title ?? code.split("/").pop() ?? code };
}
