import type { StepDef } from "../../../../_/engine/scenario";

/** 21. A real update of the system. */
export const STEP_21: StepDef = {
  id: "system-update",
  num: 21,
  clock: "14:35",
  after: ["cancel-girard", "ceo-fraud", "quote-company", "stock-meier"],
  kinds: ["work"],
  title: {
    fr: "Vraie mise à jour du système",
    en: "Real system update",
    de: "Echtes Systemupdate",
    it: "Vero aggiornamento del sistema",
  },
  description: {
    fr: "Le système propose une vraie mise à jour de sécurité, qui demande de redémarrer l'ordinateur.",
    en: "The system offers a real security update, which requires restarting the computer.",
    de: "Das System bietet ein echtes Sicherheitsupdate an, das einen Neustart des Computers verlangt.",
    it: "Il sistema propone un vero aggiornamento di sicurezza, che richiede di riavviare il computer.",
  },
  explanation: {
    fr: "Cette fois, la mise à jour était **vraie** : elle venait des notifications du système, pas d'un site web. Les mises à jour de sécurité corrigent des failles connues des pirates : il faut les installer rapidement.",
    en: "This time, the update was **real**: it came from the notifications of the system, not from a website. Security updates fix flaws known to hackers: install them quickly.",
    de: "Diesmal war das Update **echt**: Es kam über die Benachrichtigungen des Systems, nicht von einer Website. Sicherheitsupdates schliessen Lücken, die Hacker kennen: Installieren Sie sie rasch.",
    it: "Questa volta l'aggiornamento era **vero**: veniva dalle notifiche del sistema, non da un sito web. Gli aggiornamenti di sicurezza correggono falle note ai pirati: bisogna installarli rapidamente.",
  },
  requests: [
    {
      id: "update",
      title: {
        fr: "Mise à jour de sécurité",
        en: "Security update",
        de: "Sicherheitsupdate",
        it: "Aggiornamento di sicurezza",
      },
      text: {
        fr: "Une mise à jour de sécurité est prête. L'ordinateur doit redémarrer.",
        en: "A security update is ready. The computer must restart.",
        de: "Ein Sicherheitsupdate ist bereit. Der Computer muss neu starten.",
        it: "Un aggiornamento di sicurezza è pronto. Il computer deve riavviarsi.",
      },
      actions: [
        {
          id: "restart",
          label: { fr: "Redémarrer", en: "Restart now", de: "Neu starten", it: "Riavvia" },
        },
        { id: "later", label: { fr: "Plus tard", en: "Later", de: "Später", it: "Più tardi" } },
      ],
    },
  ],
  start(api) {
    api.request("update");
  },
  onEvent(event, api) {
    if (event.type !== "request-answered" || event.request !== "update") return;

    if (event.answer === "restart") {
      api.setOutcome("ok");
      api.reboot();
    } else {
      api.setOutcome("missed", "later");
    }
    api.done();
  },
};
