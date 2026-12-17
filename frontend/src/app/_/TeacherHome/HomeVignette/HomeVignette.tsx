import { GenericIconProps } from "@tolokoban/ui";

import { makeGoto } from "@/app/routes";
import { RoutePath } from "@/app/types";
import { Vignette } from "@/components/Vignette";

import Styles from "./HomeVignette.module.css";

export interface HomeVignetteProps {
  className?: string;
  /** Page opened by the vignette. */
  route: RoutePath;
  icon: React.FC<GenericIconProps>;
  children: React.ReactNode;
}

/** Vignette of the teacher's home page: a big icon above a caption. */
export function HomeVignette({ className, route, icon: Icon, children }: HomeVignetteProps) {
  return (
    <Vignette className={className} onClick={makeGoto(route)}>
      <div className={Styles.homeVignette}>
        <Icon size="3em" />
        <div>{children}</div>
        <Icon size="3em" />
      </div>
    </Vignette>
  );
}
