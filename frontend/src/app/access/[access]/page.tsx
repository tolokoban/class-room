import { ViewDialog, ViewInputText, ViewSpinner } from "@tolokoban/ui";

import { useAccessPage } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./page.module.css";

/**
 * Entry of the temporary-access mode (link `#/access/{id}` created by a teacher).
 * If the access is still valid, ask for its password, then display its activity
 * as the fake student "Stagiaire" of the fake class room "Atelier".
 */
export default function Page() {
  const tr = useTranslation();
  const page = useAccessPage();

  return (
    <div className={Styles.page}>
      {page.status === "checking" && <ViewSpinner />}
      {page.status === "invalid" && (
        <ViewDialog headColor="error" title={tr.title}>
          <p>{page.message}</p>
        </ViewDialog>
      )}
      {page.status === "password" && (
        <ViewDialog
          title={tr.title}
          buttonValidate={{
            children: tr.open,
            enabled: page.password !== "",
            waiting: page.isPending,
            onClick: page.submit,
          }}
        >
          <p>{tr.passwordHint}</p>
          <ViewInputText
            type="password"
            label={tr.password}
            value={page.password}
            onChange={page.setPassword}
            onEnterKeyPressed={page.submit}
            autofocus
          />
        </ViewDialog>
      )}
    </div>
  );
}
