import { INFOS } from "@/components/ActivitiesList/activities";
import { parseWrittenActivityCode } from "@/service/calls/written";
import { useServiceActivityCurrent } from "@/service/hooks/activity";
import { useServiceWrittenClassroom } from "@/service/hooks/written";
import { getActivityBaseCode } from "@/utils/activity";

/** The current activity of a class room, with its name (a written production has one too). */
export function useCurrentActivity(classroom: string) {
  const current = useServiceActivityCurrent(classroom);
  const code = current.data;
  const writtenId = parseWrittenActivityCode(code);
  const written = useServiceWrittenClassroom(classroom, false);
  const writtenName = written.data?.items.find((item) => item.id === writtenId)?.name;

  return {
    isLoading: current.isLoading,
    error: current.error,
    /** `undefined` while loading, `null` if there is no current activity. */
    code,
    name: code ? (INFOS[getActivityBaseCode(code)]?.title ?? writtenName) : undefined,
  };
}
