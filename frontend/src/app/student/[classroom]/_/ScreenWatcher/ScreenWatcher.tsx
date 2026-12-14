import { ViewDialog } from "@tolokoban/ui";

import { ModalDialog } from "@/components/ModalDialog";

import { useScreenWatcher } from "./hooks";
import { useTranslation } from "./translation";

export interface ScreenWatcherProps {
  /** Code of the class room to watch. */
  classroom: string;
}

/**
 * When the teacher starts a screen sharing, ask the student if they want to watch it.
 * If they accept, the sharing is displayed in a new tab of the browser.
 */
export function ScreenWatcher({ classroom }: ScreenWatcherProps) {
  const tr = useTranslation();
  const watcher = useScreenWatcher(classroom);

  return (
    <ModalDialog open={watcher.room !== null}>
      <ViewDialog
        title={tr.title}
        buttonCancel={{ children: tr.refuse, onClick: watcher.refuse }}
        buttonValidate={{ children: tr.accept, onClick: watcher.accept }}
      >
        <p>{tr.question}</p>
      </ViewDialog>
    </ModalDialog>
  );
}
