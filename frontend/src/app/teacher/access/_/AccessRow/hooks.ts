import React from "react";

import { INFOS } from "@/components/ActivitiesList/activities";
import { AccessItem } from "@/service/calls/access";

import { isAccessExpired } from "./AccessDetails/hooks";

/**
 * The card of a temporary access is collapsed by default.
 */
export function useAccessRow(item: AccessItem) {
  const [expanded, setExpanded] = React.useState(false);

  return {
    expanded,
    toggle: () => setExpanded(!expanded),
    expired: isAccessExpired(item),
    activityTitle: INFOS[item.activity]?.title ?? item.activity,
  };
}
