import { AssistantApp } from "../../../apps/Assistant";
import { BrowserApp } from "../../../apps/Browser";
import { CalculatorApp } from "../../../apps/Calculator";
import { Composer } from "../../../apps/Composer";
import { FilesApp } from "../../../apps/Files";
import { MailApp } from "../../../apps/Mail";
import { MessengerApp } from "../../../apps/Messenger";
import { MinesApp } from "../../../apps/Mines";
import { ProgramApp } from "../../../apps/Program";
import { SettingsApp } from "../../../apps/Settings";
import { ViewerApp } from "../../../apps/Viewer";
import { WriterApp } from "../../../apps/Writer";
import type { OsWindow } from "../../../engine/runtime";

export interface WindowContentProps {
  win: OsWindow;
}

/**
 * The app displayed in a window.
 */
export function WindowContent({ win }: WindowContentProps) {
  switch (win.app) {
    case "mail":
      return <MailApp win={win} />;
    case "composer":
      return <Composer win={win} />;
    case "messenger":
      return <MessengerApp win={win} />;
    case "browser":
      return <BrowserApp win={win} />;
    case "writer":
      return <WriterApp win={win} />;
    case "assistant":
      return <AssistantApp />;
    case "files":
      return <FilesApp win={win} />;
    case "settings":
      return <SettingsApp />;
    case "viewer":
      return <ViewerApp win={win} />;
    case "calculator":
      return <CalculatorApp />;
    case "mines":
      return <MinesApp />;
    case "program":
      return <ProgramApp win={win} />;
  }
}
