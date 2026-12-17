import { IconLogout, Theme, ViewFloatingButton, ViewTooltip } from "@tolokoban/ui";

import { useLogoutButton } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./LogoutButton.module.css";

const $ = Theme.classNames;

export interface LogoutButtonProps {
  className?: string;
  /** Name of the connected user, displayed at the right of the button. */
  name: string;
}

/** Floating button to logout, followed by the name of the connected user. */
export function LogoutButton({ className, name }: LogoutButtonProps) {
  const tr = useTranslation();
  const logout = useLogoutButton();

  return (
    <span className={$.join(className, Styles.logoutButton)}>
      <ViewTooltip content={tr.logout}>
        <span aria-label={tr.logout}>
          <ViewFloatingButton
            size="S"
            icon={IconLogout}
            enabled={!logout.isPending}
            onClick={logout.submit}
          />
        </span>
      </ViewTooltip>
      <span>{name}</span>
    </span>
  );
}
