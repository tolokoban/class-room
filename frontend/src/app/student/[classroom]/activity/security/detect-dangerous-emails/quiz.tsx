import { Quiz, QuizItem } from "@/types";
import { EmailChoice } from "./_/EmailChoice";
import { EmailClientView } from "./_/EmailClientView";
import { EMAILS } from "./_/emails";

/** Choice ids: they are stored in the results, never change them. */
const SAFE = "safe";
const DANGEROUS = "dangerous";

export const QUIZ: Quiz = {
  id: "detect-dangerous-emails",
  title: {
    fr: "Détecter les e-mails dangereux",
    en: "Detecting dangerous emails",
    de: "Gefährliche E-Mails erkennen",
    it: "Riconoscere le e-mail pericolose",
  },
  items: Object.fromEntries(
    EMAILS.map((email): [string, QuizItem] => [
      email.id,
      {
        kind: "qcm",
        question: <EmailClientView key={email.id} email={email} />,
        choices: {
          [SAFE]: <EmailChoice />,
          [DANGEROUS]: <EmailChoice dangerous />,
        },
        answers: { [email.attack ? DANGEROUS : SAFE]: email.explanation },
      },
    ]),
  ),
};
