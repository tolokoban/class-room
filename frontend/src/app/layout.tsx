import { isString } from "@tolokoban/type-guards";
import { IconHome, ViewFloatingButton } from "@tolokoban/ui";

import { Login } from "@/components/Login";
import SelectLanguage from "@/components/SelectLanguage";
import { isDemoUser } from "@/service/demo/user";
import { isTeacher, State } from "@/state";
import { isEmbedded } from "@/utils/embedded";
import { ActivateActivity } from "./_/ActivateActivity";
import { DemoBanner } from "./_/DemoBanner";
import { EmbeddedLayout } from "./_/EmbeddedLayout";
import { FilesButton } from "./_/FilesButton";
import { LogoutButton } from "./_/LogoutButton";
import { TemporaryAccessButton } from "./_/TemporaryAccessButton";
import { TemporaryAccessGuard } from "./_/TemporaryAccessGuard";
import { useHelpKey } from "./hooks";
import { makeGoto, useRouteContext, useRouteParamAsString } from "./routes";

import Styles from "./layout.module.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  const user = State.user.useValue();
  const userPending = State.userPending.useValue();
  const classroom = useRouteParamAsString("classroom");
  const route = useRouteContext()?.route;
  // The page of a temporary access, and the help, are displayed even if nobody is connected.
  useHelpKey();
  const isPublicPage =
    route === "/access/[access]" || route === "/help" || route === "/help/[page]";

  // An activity slide of a broadcast presentation (see `BroadcastStage`): no header.
  if (isEmbedded()) return <EmbeddedLayout>{children}</EmbeddedLayout>;
  // The screen sharing seen by a student fills the whole tab: no header, no login.
  if (route === "/screen/[room]") return <>{children}</>;
  // So does the slideshow broadcast by a teacher (the page checks that they are connected).
  if (route === "/teacher/presentations/[presentation]/broadcast/[classroom]") {
    return <>{children}</>;
  }

  return (
    <div className={Styles.layout}>
      {isDemoUser(user) && <DemoBanner />}
      <TemporaryAccessGuard />
      <header>
        <div>
          {isTeacher(user) && (
            <ViewFloatingButton size="S" icon={IconHome} onClick={makeGoto("/")} />
          )}
          <TemporaryAccessButton />
          <div className={Styles.light}>Class Room{classroom && ` (${classroom})`}</div>
          {isTeacher(user) && <ActivateActivity />}
        </div>
        {user && <LogoutButton name={isString(user) ? user : user.name} />}
        <FilesButton />
        <SelectLanguage />
      </header>
      <main>{user === null && !isPublicPage ? !userPending && <Login /> : children}</main>
    </div>
  );
}
