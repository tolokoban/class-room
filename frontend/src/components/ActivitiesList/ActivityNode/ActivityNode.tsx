import { IconChevronDown, IconChevronRight, Theme } from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";

import { ACTIVITIES } from "../activities";
import { ActivityTree, SelectedActivity } from "../hooks";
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
  /** Code of the selected activity, if any. */
  selected?: string;
  /** Called when the user clicks an activity (not a folder). */
  onSelect(this: void, activity: SelectedActivity): void;
}

/**
 * An item of the tree of activities: a folder that can be expanded/collapsed
 * (a group of activities), or a link to an activity (a button if there is no class room).
 */
export function ActivityNode({
  className,
  activity: [name, children],
  path,
  tree,
  selected,
  onSelect,
}: ActivityNodeProps) {
  const node = useActivityNode([...path, name], Boolean(children), tree, onSelect);
  const Chevron = node.expanded ? IconChevronDown : IconChevronRight;

  return (
    <li
      className={$.join(className, Styles.activityNode)}
      role="treeitem"
      aria-expanded={children ? node.expanded : undefined}
    >
      <div className={$.join(!children && node.code === selected && Styles.selected)}>
        {children ? (
          <button type="button" onClick={node.toggle}>
            <Chevron className={Styles.chevron} size="1em" />
            <FileIcon kind={node.expanded ? "folder-open" : "folder"} />
            <strong>{node.title}</strong>
          </button>
        ) : node.href ? (
          <a href={node.href} onClick={node.select}>
            <FileIcon kind="document" />
            <span>{node.title}</span>
          </a>
        ) : (
          <button type="button" className={Styles.leaf} onClick={node.select}>
            <FileIcon kind="document" />
            <span>{node.title}</span>
          </button>
        )}
        {node.description && <ActivityDescription markdown={node.description} />}
      </div>
      {children && node.expanded && (
        <ul role="group">
          {children.map((child) => (
            <ActivityNode
              key={child[0]}
              activity={child}
              path={node.path}
              tree={tree}
              selected={selected}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </li>
  );
}
