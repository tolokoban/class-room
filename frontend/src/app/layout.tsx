import { isString } from "@tolokoban/type-guards";
import { IconHome, ViewFloatingButton } from "@tolokoban/ui";

import { Login } from "@/components/Login";
import SelectLanguage from "@/components/SelectLanguage";
import { isDemoUser } from "@/service/demo/user";
import { isTeacher, State } from "@/state";
import { ActivateActivity } from "./_/ActivateActivity";
import { DemoBanner } from "./_/DemoBanner";
import { FilesButton } from "./_/FilesButton";
import { LogoutButton } from "./_/LogoutButton";
import { TemporaryAccessButton } from "./_/TemporaryAccessButton";
import { TemporaryAccessGuard } from "./_/TemporaryAccessGuard";
import { makeGoto, useRouteContext, useRouteParamAsString } from "./routes";

import Styles from "./layout.module.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  const user = State.user.useValue();
  const userPending = State.userPending.useValue();
  const classroom = useRouteParamAsString("classroom");
  const route = useRouteContext()?.route;
  // The page of a temporary access is displayed even if nobody is connected.
  const isPublicPage = route === "/access/[access]";

  // The screen sharing seen by a student fills the whole tab: no header, no login.
  if (route === "/screen/[room]") return <>{children}</>;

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
