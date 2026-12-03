import { Theme } from "@tolokoban/ui";

import { useTranslation } from "../../translation";
import { usePasswordChange } from "./hooks";

import App from "../app.module.css";
import Styles from "./SettingsApp.module.css";

const $ = Theme.classNames;

export interface SettingsAppProps {
  className?: string;
}

/**
 * The settings of the system: change the password of the session.
 */
export function SettingsApp({ className }: SettingsAppProps) {
  const tr = useTranslation();
  const p = usePasswordChange();

  return (
    <div className={$.join(className, App.app, Styles.settingsApp)}>
      <form onSubmit={p.handleSubmit}>
        <h2>{tr.settingsPassword}</h2>
        <label>
          <span>{tr.settingsCurrent}</span>
          <input
            type="password"
            value={p.current}
            onChange={(event) => p.setCurrent(event.target.value)}
          />
        </label>
        <label>
          <span>{tr.settingsNew}</span>
          <input
            type="password"
            value={p.next}
            onChange={(event) => p.setNext(event.target.value)}
          />
        </label>
        <label>
          <span>{tr.settingsConfirm}</span>
          <input
            type="password"
            value={p.confirm}
            onChange={(event) => p.setConfirm(event.target.value)}
          />
        </label>
        {p.message && <p className={p.success ? Styles.success : Styles.error}>{p.message}</p>}
        <button type="submit" className={App.primary}>
          {tr.settingsChange}
        </button>
      </form>
    </div>
  );
}
