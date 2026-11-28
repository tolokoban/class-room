import { Theme } from "@tolokoban/ui";

import { Library } from "../../../hooks";
import { useFolderBadges } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./FolderBadges.module.css";

const $ = Theme.classNames;

export interface FolderBadgesProps {
  className?: string;
  library: Library;
  folderId: number;
}

/**
 * The class rooms where a folder is visible: filled when it is assigned directly,
 * outlined when it inherits the assignment from one of its ancestors.
 */
export function FolderBadges({ className, library, folderId }: FolderBadgesProps) {
  const tr = useTranslation();
  const badges = useFolderBadges(library, folderId);
  if (badges.length === 0) return null;

  return (
    <span className={$.join(className, Styles.folderBadges)}>
      {badges.map((badge) => (
        <span
          key={badge.id}
          className={$.join(badge.direct ? Styles.direct : Styles.inherited)}
          title={badge.direct ? tr.direct : tr.inherited}
        >
          {badge.name}
        </span>
      ))}
    </span>
  );
}
