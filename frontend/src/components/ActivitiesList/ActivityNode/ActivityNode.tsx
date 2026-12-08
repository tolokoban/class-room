import { IconChevronDown, IconChevronRight, Theme } from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";

import { ACTIVITIES } from "../activities";
import { ActivityTree } from "../hooks";
import { ActivityDescription } from "./ActivityDescription";
import { useActivityNode } from "./hooks";

import Styles from "./ActivityNode.module.css";

const $ = Theme.classNames;

export interface ActivityNodeProps {
  className?: string;
  activity: (typeof ACTIVITIES)[number];
  /** Names of the ancestors of this activity. */
  path: string[];
  tree: ActivityTree;
}

/**
 * An item of the tree of activities: a folder that can be expanded/collapsed
 * (a group of activities), or a link to an activity.
 */
export function ActivityNode({
  className,
  activity: [name, children],
  path,
  tree,
}: ActivityNodeProps) {
  const node = useActivityNode([...path, name], Boolean(children), tree);
  const Chevron = node.expanded ? IconChevronDown : IconChevronRight;

  return (
    <li
      className={$.join(className, Styles.activityNode)}
      role="treeitem"
      aria-expanded={children ? node.expanded : undefined}
    >
      <div>
        {children ? (
          <button type="button" onClick={node.toggle}>
            <Chevron className={Styles.chevron} size="1em" />
            <FileIcon kind={node.expanded ? "folder-open" : "folder"} />
            <strong>{node.title}</strong>
          </button>
        ) : (
          <a href={node.href} onClick={node.openMenu}>
            <FileIcon kind="document" />
            <span>{node.title}</span>
          </a>
        )}
        {node.description && <ActivityDescription markdown={node.description} />}
      </div>
      {children && node.expanded && (
        <ul role="group">
          {children.map((child) => (
            <ActivityNode key={child[0]} activity={child} path={node.path} tree={tree} />
          ))}
        </ul>
      )}
    </li>
  );
}
