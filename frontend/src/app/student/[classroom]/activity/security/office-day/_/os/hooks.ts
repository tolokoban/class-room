import { useTranslation } from "../translation";
import type { AppId } from "../engine/runtime";
import type { LauncherId } from "./apps";

/** @returns A function giving the translated name of an app of the launcher. */
export function useLauncherLabel(): (id: LauncherId) => string {
  const tr = useTranslation();
  return (id) => {
    switch (id) {
      case "mail":
        return tr.appMail;
      case "messenger":
        return tr.appMessenger;
      case "browser":
        return tr.appBrowser;
      case "writer":
        return tr.appWriter;
      case "assistant":
        return tr.appAssistant;
      case "files":
        return tr.appFiles;
      case "settings":
        return tr.appSettings;
      case "mines":
        return tr.appMines;
      case "calculator":
        return tr.appCalculator;
      case "guide":
        return tr.appGuide;
    }
  };
}

/** @returns A function giving the translated name of an app (for the title of its windows). */
export function useAppLabel(): (app: AppId) => string {
  const tr = useTranslation();
  const launcher = useLauncherLabel();
  return (app) => {
    if (app === "composer") return tr.appComposer;
    if (app === "viewer") return tr.appViewer;
    if (app === "program") return tr.appProgram;
    return launcher(app);
  };
}
