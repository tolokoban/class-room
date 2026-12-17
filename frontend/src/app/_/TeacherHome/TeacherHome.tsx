import { IconBook, IconEdit, IconPlay, IconShare, IconUser, Theme } from "@tolokoban/ui";

import { isDemoUser } from "@/service/demo/user";
import { State } from "@/state";

import { HomeVignette } from "./HomeVignette";
import { useTranslation } from "./translation";

import Styles from "./TeacherHome.module.css";

const $ = Theme.classNames;

export interface TeacherHomeProps {
  className?: string;
}

/** Home page of the teacher: a grid of vignettes leading to their main pages. */
export function TeacherHome({ className }: TeacherHomeProps) {
  const tr = useTranslation();
  const user = State.user.useValue();

  return (
    <div className={$.join(className, Styles.teacherHome)}>
      <HomeVignette route="/teacher/classes" icon={IconUser}>
        {tr.classes}
      </HomeVignette>
      <HomeVignette route="/teacher/written" icon={IconEdit}>
        {tr.written}
      </HomeVignette>
      <HomeVignette route="/teacher/files" icon={IconBook}>
        {tr.files}
      </HomeVignette>
      <HomeVignette route="/teacher/presentations" icon={IconPlay}>
        {tr.presentations}
      </HomeVignette>
      {/* The temporary accesses of the "Demo Teacher" would only work in their browser. */}
      {!isDemoUser(user) && (
        <HomeVignette route="/teacher/access" icon={IconShare}>
          {tr.accesses}
        </HomeVignette>
      )}
    </div>
  );
}
