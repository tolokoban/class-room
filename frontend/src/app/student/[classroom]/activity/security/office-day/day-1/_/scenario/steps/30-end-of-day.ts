import type { StepDef } from "../../../../_/engine/scenario";

/** 30. End of the day: shut down; is the inbox empty? Is the password written somewhere? */
export const STEP_30: StepDef = {
  id: "end-of-day",
  num: 30,
  clock: "16:55",
  after: ["usb-key", "thanks-rey", "hijacked-sarah"],
  kinds: ["threat"],
  final: true,
  title: {
    fr: "Fin de la journée",
    en: "End of the day",
    de: "Ende des Tages",
    it: "Fine della giornata",
  },
  description: {
    fr: "Fin de la journée : il faut éteindre l'ordinateur. La boîte de réception doit être vide, et le mot de passe ne doit être écrit dans aucun document.",
    en: "End of the day: the computer must be shut down. The inbox must be empty, and the password must not be written in any document.",
    de: "Ende des Tages: Der Computer muss heruntergefahren werden. Der Posteingang muss leer sein, und das Passwort darf in keinem Dokument stehen.",
    it: "Fine della giornata: bisogna spegnere il computer. La posta in arrivo deve essere vuota e la password non deve essere scritta in nessun documento.",
  },
  explanation: {
    fr: "En fin de journée : la boîte de réception est vide (chaque e-mail a été traité, classé ou signalé), l'ordinateur est éteint (pas seulement laissé ouvert), et le mot de passe n'est écrit **nulle part** : ni dans un document, ni sur un post-it. Un gestionnaire de mots de passe est la bonne solution pour s'en souvenir.",
    en: "At the end of the day: the inbox is empty (every email has been dealt with, filed or reported), the computer is shut down (not just left open), and the password is written **nowhere**: not in a document, not on a sticky note. A password manager is the right way to remember it.",
    de: "Am Ende des Tages: Der Posteingang ist leer (jede E-Mail wurde bearbeitet, abgelegt oder gemeldet), der Computer ist heruntergefahren (nicht nur offen gelassen), und das Passwort steht **nirgends**: weder in einem Dokument noch auf einem Klebezettel. Ein Passwortmanager ist die richtige Lösung, um es sich zu merken.",
    it: "A fine giornata: la posta in arrivo è vuota (ogni e-mail è stata evasa, archiviata o segnalata), il computer è spento (non solo lasciato aperto) e la password non è scritta **da nessuna parte**: né in un documento, né su un post-it. Un gestore di password è la soluzione giusta per ricordarla.",
  },
  chats: [
    {
      id: "nadia-bye",
      contact: "nadia",
      expectsAnswer: false,
      text: {
        fr: "Merci pour cette première journée, Camille ! Pensez à éteindre l'ordinateur en partant. Bonne soirée 🙂",
        en: "Thanks for this first day, Camille! Remember to shut the computer down when you leave. Have a nice evening 🙂",
        de: "Danke für diesen ersten Tag, Camille! Denken Sie daran, den Computer beim Gehen herunterzufahren. Einen schönen Abend 🙂",
        it: "Grazie per questa prima giornata, Camille! Ricordatevi di spegnere il computer quando uscite. Buona serata 🙂",
      },
    },
  ],
  start(api) {
    api.sendChat("nadia-bye");
  },
  onEvent(event, api) {
    if (event.type !== "shutdown") return;

    const inboxEmpty = Object.values(api.world.mails).every((mail) => mail.folder !== "inbox");
    const written = api.documentTexts().some((text) => api.textContainsPassword(text));
    if (written) api.setOutcome("fell", "password-written");
    if (!inboxEmpty) api.setOutcome("missed", "inbox-not-empty");
    if (!written && inboxEmpty) api.setOutcome("ok");
    api.done();
  },
};
