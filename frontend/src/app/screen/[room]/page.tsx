import { IconFullscreen, IconReload, ViewFloatingButton, ViewSpinner } from "@tolokoban/ui";

import { useRouteParamAsString } from "@/app/routes";
import { UiButton } from "@/components/UiButton";

import { ZoomableScreen } from "./_/ZoomableScreen";
import { useScreenViewer } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./page.module.css";

/**
 * Tab opened by a student who accepted the screen sharing of their teacher.
 * The video fills the whole page, and the student can zoom in with a click.
 * It is outside of `/student/[classroom]/`,
 * so the watcher of the current activity does not send this tab elsewhere.
 */
export default function Page() {
  const tr = useTranslation();
  const room = useRouteParamAsString("room");
  const viewer = useScreenViewer(room);
  const isWaiting = viewer.status === "connecting" || viewer.status === "waiting";
  const isOver = !isWaiting && viewer.status !== "connected";

  return (
    <div className={Styles.page}>
      <ZoomableScreen stream={viewer.stream} />
      {isWaiting && (
        <div className={Styles.message}>
          <ViewSpinner>{tr.connecting}</ViewSpinner>
        </div>
      )}
      {isOver && (
        <div className={Styles.message}>
          <p>{getOverMessage(viewer.status, tr)}</p>
          <UiButton icon={IconReload} onClick={viewer.retry}>
            {tr.retry}
          </UiButton>
        </div>
      )}
      {viewer.status === "connected" && (
        <ViewFloatingButton
          className={Styles.fullscreen}
          size="S"
          icon={IconFullscreen}
          onClick={viewer.toggleFullscreen}
        />
      )}
    </div>
  );
}

/** @returns The message explaining why there is no video (anymore). */
function getOverMessage(
  status: string,
  tr: { ended: string; notFound: string; failed: string },
): string {
  if (status === "ended") return tr.ended;
  if (status === "not-found") return tr.notFound;
  return tr.failed;
}
