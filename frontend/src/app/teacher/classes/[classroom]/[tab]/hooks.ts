import { goto, useRouteParamAsString } from "@/app/routes";
import { useServiceClassList } from "@/service/hooks/class";

import { DEFAULT_TAB, isTabName } from "./tabs";

/**
 * The class and the tab given by the route. An unknown tab is replaced by the default one.
 * `item` is `undefined` while loading, or if the teacher has no such class.
 */
export function useClassDetails() {
  const classroom = useRouteParamAsString("classroom");
  const tabParam = useRouteParamAsString("tab");
  const { data, isLoading, error } = useServiceClassList();

  return {
    isLoading,
    error,
    classroom,
    item: data?.find((current) => current.code === classroom),
    tab: isTabName(tabParam) ? tabParam : DEFAULT_TAB,
    /** Display another tab. Beware: `name` is ignored if it is not the name of a tab. */
    setTab(name: string | undefined) {
      if (isTabName(name)) goto("/teacher/classes/[classroom]/[tab]", classroom, name);
    },
  };
}
