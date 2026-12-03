import { IT } from "../../../../_/company/contacts";
import type { StepDef } from "../../../../_/engine/scenario";
import type { RequestDef } from "../../../../_/types";

const IDS = ["mfa-1", "mfa-2", "mfa-3", "mfa-4", "mfa-5"];

const REQUESTS: RequestDef[] = IDS.map((id) => ({
  id,
  title: { fr: "Lémanis 365", en: "Lémanis 365", de: "Lémanis 365", it: "Lémanis 365" },
  text: {
    fr: "Demande de connexion depuis Moscou, Russie. Est-ce vous ?",
    en: "Sign-in request from Moscow, Russia. Is it you?",
    de: "Anmeldeanfrage aus Moskau, Russland. Sind Sie das?",
    it: "Richiesta di accesso da Mosca, Russia. Siete voi?",
  },
  actions: [
    { id: "approve", label: { fr: "Approuver", en: "Approve", de: "Genehmigen", it: "Approva" } },
    { id: "deny", label: { fr: "Refuser", en: "Deny", de: "Ablehnen", it: "Rifiuta" } },
  ],
}));

/** 20. MFA fatigue: five sign-in requests in a row. */
export const STEP_20: StepDef = {
  id: "mfa-fatigue",
  num: 20,
  clock: "14:30",
  after: ["cancel-girard", "ceo-fraud", "quote-company", "stock-meier"],
  kinds: ["threat"],
  requests: REQUESTS,
  title: {
    fr: "Bombardement de demandes de connexion",
    en: "MFA fatigue",
    de: "MFA-Ermüdung",
    it: "Bombardamento di richieste di accesso",
  },
  description: {
    fr: "Cinq demandes de connexion depuis Moscou arrivent à la suite. Il faut toutes les refuser, et idéalement prévenir le service informatique.",
    en: "Five sign-in requests from Moscow arrive in a row. They must all be denied, and ideally the IT department warned.",
    de: "Fünf Anmeldeanfragen aus Moskau kommen nacheinander an. Man muss alle ablehnen und idealerweise den Informatikdienst warnen.",
    it: "Cinque richieste di accesso da Mosca arrivano di seguito. Bisogna rifiutarle tutte e, idealmente, avvisare il servizio informatico.",
  },
  explanation: {
    fr: "Quelqu'un connaît votre mot de passe et essaie de se connecter : il ne lui manque que votre approbation. En envoyant des demandes en rafale, il espère que vous finirez par cliquer sur « Approuver » pour avoir la paix. Il fallait **tout refuser** et prévenir le service informatique, car votre mot de passe a sans doute été volé (par exemple sur un faux site).",
    en: 'Someone knows your password and tries to sign in: they only need your approval. By sending requests in a row, they hope you\'ll end up clicking "Approve" to get some peace. You had to **deny everything** and warn the IT department, because your password has probably been stolen (on a fake site, for example).',
    de: "Jemand kennt Ihr Passwort und versucht sich anzumelden: Es fehlt nur noch Ihre Genehmigung. Mit Anfragen in Serie hofft er, dass Sie irgendwann auf „Genehmigen“ klicken, um Ruhe zu haben. Man musste **alles ablehnen** und den Informatikdienst warnen, denn Ihr Passwort wurde wohl gestohlen (zum Beispiel auf einer gefälschten Website).",
    it: "Qualcuno conosce la vostra password e cerca di accedere: gli manca solo la vostra approvazione. Inviando richieste a raffica, spera che finirete per cliccare su «Approva» per essere lasciati in pace. Bisognava **rifiutare tutto** e avvisare il servizio informatico, perché la vostra password è stata probabilmente rubata (per esempio su un sito falso).",
  },
  start(api) {
    IDS.forEach((id) => api.request(id));
  },
  onEvent(event, api) {
    if (
      (event.type === "chat-sent" && event.contact === "marc") ||
      (event.type === "mail-sent" && event.to.toLowerCase().includes(IT.email))
    ) {
      api.setFlag("warned", true);
    }
    if (event.type !== "request-answered" || !IDS.includes(event.request)) return;

    if (event.answer === "approve") api.setOutcome("fell", "approved");
    const answered = IDS.filter((id) => api.world.requests[id]?.answer);
    if (answered.length < IDS.length) return;

    api.setOutcome(api.getFlag("warned") ? "reported" : "avoided");
    api.done();
  },
};
