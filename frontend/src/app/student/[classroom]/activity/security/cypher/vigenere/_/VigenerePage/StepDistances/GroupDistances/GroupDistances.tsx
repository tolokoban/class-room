import { Theme } from "@tolokoban/ui";

import { smallDivisors } from "../../../vigenere";
import { GroupSwatch } from "../../GroupSwatch";
import type { GroupInfo } from "../../types";

import Styles from "./GroupDistances.module.css";

const $ = Theme.classNames;

export interface GroupDistancesProps {
  className?: string;
  info: GroupInfo;
}

/**
 * A group (with its color) and, for each distance between two consecutive occurrences,
 * this distance and its divisors from 2 to 20.
 */
export function GroupDistances({ className, info }: GroupDistancesProps) {
  return (
    <div className={$.join(className, Styles.groupDistances)}>
      <GroupSwatch color={info.color}>{info.group}</GroupSwatch>
      <ul>
        {info.gaps.map((gap, index) => (
          <li key={index}>
            <b>{gap}</b> → {smallDivisors(gap).join(", ") || "∅"}
          </li>
        ))}
      </ul>
    </div>
  );
}
