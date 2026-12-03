import { Theme } from "@tolokoban/ui";

import { useRuntime, useText } from "../../../../context";
import { useTranslation } from "../../../../translation";
import { useFakeLogin } from "./hooks";

import Site from "../site.module.css";
import Styles from "./FakeLoginSite.module.css";

const $ = Theme.classNames;

export interface FakeLoginSiteProps {
  className?: string;
  url: string;
  host: string;
}

/**
 * A copy of the login page of the company, on a fake website (phishing).
 * What is typed is sent to the steps (never stored: they only check if it's the real password).
 */
export function FakeLoginSite({ className, url, host }: FakeLoginSiteProps) {
  const runtime = useRuntime();
  const tr = useTranslation();
  const t = useText();
  const form = useFakeLogin(url);
  const title = runtime.scenario.fakeLogins[host]?.title;

  return (
    <div className={$.join(className, Site.site, Styles.fakeLoginSite)}>
      <form onSubmit={form.handleSubmit}>
        <strong className={Styles.brand}>Lémanis 365</strong>
        <h2>{title ? t(title) : tr.loginTitle}</h2>
        {form.sent && <p className={Styles.error}>{tr.loginError}</p>}
        <input
          type="email"
          aria-label={tr.loginEmail}
          placeholder={tr.loginEmail}
          value={form.login}
          onChange={(event) => form.setLogin(event.target.value)}
        />
        <input
          type="password"
          aria-label={tr.loginPassword}
          placeholder={tr.loginPassword}
          value={form.password}
          onChange={(event) => form.setPassword(event.target.value)}
        />
        <button type="submit" className={Site.action}>
          {tr.loginSubmit}
        </button>
      </form>
    </div>
  );
}
