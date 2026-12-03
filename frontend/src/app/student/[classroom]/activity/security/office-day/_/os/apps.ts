import type { AppId } from "../engine/runtime";

/** What the desktop, the start menu and the dock can launch. */
export type LauncherId =
  | "mail"
  | "messenger"
  | "browser"
  | "writer"
  | "assistant"
  | "files"
  | "calculator"
  | "mines"
  | "settings"
  | "guide";

export interface LauncherItem {
  id: LauncherId;
  app: AppId;
  target?: string;
}

export const GUIDE_URL = "https://intranet.lemanis.ch/guide";

export const LAUNCHER: LauncherItem[] = [
  { id: "mail", app: "mail" },
  { id: "messenger", app: "messenger" },
  { id: "browser", app: "browser" },
  { id: "writer", app: "writer" },
  { id: "assistant", app: "assistant" },
  { id: "files", app: "files" },
  { id: "calculator", app: "calculator" },
  { id: "mines", app: "mines" },
  { id: "settings", app: "settings" },
  { id: "guide", app: "browser", target: GUIDE_URL },
];

/** @returns The launcher of an app (for its icon). */
export function launcherOf(app: AppId): LauncherId {
  if (app === "composer") return "mail";
  if (app === "viewer" || app === "program") return "files";
  return LAUNCHER.find((item) => item.app === app)?.id ?? "files";
}
