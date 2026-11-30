import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../translation";
import { commonDivisors, smallDivisors } from "../../vigenere";
import { GroupSwatch } from "../GroupSwatch";
import type { GroupInfo } from "../types";

import Styles from "./DivisorsBox.module.css";

const $ = Theme.classNames;

export interface DivisorsBoxProps {
  className?: string;
  /** The group hovered in the right column (step 1). */
  info: GroupInfo;
}

/**
 * Box shown at the bottom left of the page while the mouse is over a group (a tooltip would be cut):
 * the group, the divisors (2 to 20) shared by all its distances ("Diviseurs : 5, 7"),
 * then a table with each distance and its own divisors (2 to 20).
 * When no divisor is shared, a sentence explains that some repeats are probably due to chance.
 */
export function DivisorsBox({ className, info }: DivisorsBoxProps) {
  const tr = useTranslation();
  const divisors = commonDivisors(info.gaps);
  return (
    <div className={$.join(className, Styles.divisorsBox)}>
      <header>
        <GroupSwatch color={info.color}>{info.group}</GroupSwatch>
        <b>{tr.divisorsTooltip$(divisors.length > 0 ? divisors.join(", ") : tr.noDivisor)}</b>
      </header>
      <table>
        <thead>
          <tr>
            <th>{tr.columnDistance}</th>
            <th>{tr.columnDivisors}</th>
          </tr>
        </thead>
        <tbody>
          {info.gaps.map((gap, index) => (
            <tr key={index}>
              <td>{gap}</td>
              <td>{smallDivisors(gap).join(", ") || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {divisors.length === 0 && <p>{tr.noDivisorExplanation}</p>}
    </div>
  );
}
