import { Theme } from "@tolokoban/ui";

import { WrittenManager } from "@/components/WrittenManager";

import { WrittenProductions } from "./WrittenProductions";

import Styles from "./ProductionsTab.module.css";

const $ = Theme.classNames;

export interface ProductionsTabProps {
  className?: string;
  /** Code of the class room. */
  classroom: string;
}

/**
 * The written productions assigned to a class room, then the manager of all the
 * written productions of the teacher.
 */
export function ProductionsTab({ className, classroom }: ProductionsTabProps) {
  return (
    <div className={$.join(className, Styles.productionsTab)}>
      <WrittenProductions classroom={classroom} />
      <WrittenManager compact />
    </div>
  );
}
