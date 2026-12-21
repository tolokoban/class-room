import { IconRefresh, IconShare, IconStop, ViewSpinner } from "@tolokoban/ui";

import { useRouteParamAsString } from "@/app/routes";
import { ScreenVideo } from "@/components/ScreenVideo";
import { TeacherOnly } from "@/components/TeacherOnly";
import { UiButton } from "@/components/UiButton";
import { isTeacher, State } from "@/state";

import { useScreenControl } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./page.module.css";

/**
 * Control tab of the screen sharing of a class room, opened from its overview.
 * The sharing lasts as long as this tab is open.
 */
export default function Page() {
  const tr = useTranslation();
  const classroom = useRouteParamAsString("classroom");
  const user = State.user.useValue();
  const control = useScreenControl(classroom);

  if (!isTeacher(user)) return <TeacherOnly />;

  return (
    <div className={Styles.page}>
      <section>
        <header>{tr.title$(classroom)}</header>
        <div>
          {control.status === "idle" && <p>{tr.intro}</p>}
          {control.status === "starting" && <ViewSpinner>{tr.starting}</ViewSpinner>}
          {control.status === "sharing" && (
            <>
              <ScreenVideo className={Styles.preview} stream={control.stream} />
              <p>{tr.viewers$(`${control.viewers}`)}</p>
            </>
          )}
        </div>
        <footer>
          <span>{tr.hint}</span>
          {control.status === "idle" && (
            <UiButton icon={IconShare} onClick={() => void control.start()}>
              {tr.start}
            </UiButton>
          )}
          {control.status === "sharing" && (
            <>
              <UiButton icon={IconRefresh} onClick={() => void control.change()}>
                {tr.change}
              </UiButton>
              <UiButton color="error" icon={IconStop} onClick={control.stop}>
                {tr.stop}
              </UiButton>
            </>
          )}
        </footer>
      </section>
    </div>
  );
}
