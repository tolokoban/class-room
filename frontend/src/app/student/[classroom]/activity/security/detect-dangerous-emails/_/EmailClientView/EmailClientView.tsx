import { Theme } from "@tolokoban/ui";

import { Md } from "@/components/Md";
import { FakeEmail } from "../types";
import { ClientFolders } from "./ClientFolders";
import { ClientMessage } from "./ClientMessage";
import { ClientThreads } from "./ClientThreads";
import { useText } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./EmailClientView.module.css";

const $ = Theme.classNames;

export interface EmailClientViewProps {
  className?: string;
  email: FakeEmail;
}

/** The context of the email, then the email displayed in a window that looks like Thunderbird. */
export function EmailClientView({ className, email }: EmailClientViewProps) {
  const tr = useTranslation();
  const text = useText();
  return (
    <div className={$.join(className, Styles.emailClientView)}>
      <div className={Styles.context}>
        <strong>{tr.context}</strong>
        <Md value={text(email.context)} />
      </div>
      <div className={Styles.window}>
        <ClientFolders />
        <main>
          <ClientThreads email={email} />
          <ClientMessage email={email} />
        </main>
      </div>
    </div>
  );
}
