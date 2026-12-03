import { Theme, ViewSpinner } from "@tolokoban/ui";

import { useTranslation } from "../../translation";

import Overlay from "../overlay.module.css";
import Styles from "./RebootScreen.module.css";

const $ = Theme.classNames;

export interface RebootScreenProps {
  className?: string;
}

/**
 * The fake reboot of the system update.
 */
export function RebootScreen({ className }: RebootScreenProps) {
  const tr = useTranslation();

  return (
    <div className={$.join(className, Overlay.overlay, Styles.rebootScreen)}>
      <div>
        <ViewSpinner />
        <p>{tr.rebooting}</p>
      </div>
    </div>
  );
}
