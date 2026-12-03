import {
  IconBook,
  IconChatQuestion,
  IconEdit,
  IconGear,
  IconLink,
  IconMail,
  IconPlug,
  IconSend,
  Theme,
} from "@tolokoban/ui";

import { FileIcon } from "@/components/FileIcon";
import type { LauncherId } from "../apps";

import Styles from "./AppIcon.module.css";

const $ = Theme.classNames;

export interface AppIconProps {
  className?: string;
  id: LauncherId | "usb";
}

/**
 * The colored tile of an app (desktop, start menu, dock, title of the windows).
 */
export function AppIcon({ className, id }: AppIconProps) {
  return <div className={$.join(className, Styles.appIcon, Styles[id])}>{renderIcon(id)}</div>;
}

function renderIcon(id: LauncherId | "usb") {
  switch (id) {
    case "mail":
      return <IconMail />;
    case "messenger":
      return <IconSend />;
    case "browser":
      return <IconLink />;
    case "writer":
      return <IconEdit />;
    case "assistant":
      return <IconChatQuestion />;
    case "files":
      return <FileIcon kind="folder" />;
    case "settings":
      return <IconGear />;
    case "calculator":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 2v4h10V4zm0 6v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2zm-8 4v2h2v-2zm4 0v2h2v-2zm4 0v6h2v-6zm-8 4v2h2v-2zm4 0v2h2v-2z"
          />
        </svg>
      );
    case "mines":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M11 1h2v3.06A8 8 0 0 1 16.9 5.7l2.17-2.17 1.41 1.41-2.17 2.17A8 8 0 0 1 19.94 11H23v2h-3.06a8 8 0 0 1-1.63 3.9l2.17 2.17-1.41 1.41-2.17-2.17A8 8 0 0 1 13 19.94V23h-2v-3.06a8 8 0 0 1-3.9-1.63l-2.17 2.17-1.41-1.41 2.17-2.17A8 8 0 0 1 4.06 13H1v-2h3.06A8 8 0 0 1 5.7 7.1L3.53 4.93l1.41-1.41L7.1 5.69A8 8 0 0 1 11 4.06zm-1 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"
          />
        </svg>
      );
    case "guide":
      return <IconBook />;
    case "usb":
      return <IconPlug />;
  }
}
