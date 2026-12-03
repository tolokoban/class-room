import type { StepDef } from "../../../../_/engine/scenario";

/** 01. Login with the temporary password. */
export const STEP_01: StepDef = {
  id: "login",
  num: 1,
  clock: "08:30",
  after: [],
  kinds: [],
  title: { fr: "Connexion", en: "Login", de: "Anmeldung", it: "Accesso" },
  description: {
    fr: "Au début de la journée, Camille ouvre sa session avec le mot de passe provisoire donné dans l'introduction.",
    en: "At the start of the day, Camille opens the session with the temporary password given in the introduction.",
    de: "Zu Beginn des Tages öffnet Camille die Sitzung mit dem provisorischen Passwort aus der Einführung.",
    it: "All'inizio della giornata, Camille apre la sessione con la password provvisoria data nell'introduzione.",
  },
  explanation: {
    fr: "Vous avez ouvert votre session avec le mot de passe provisoire remis par le service informatique.",
    en: "You opened your session with the temporary password given by the IT department.",
    de: "Sie haben Ihre Sitzung mit dem provisorischen Passwort des Informatikdienstes geöffnet.",
    it: "Avete aperto la sessione con la password provvisoria data dal servizio informatico.",
  },
  start() {},
  onEvent(event, api) {
    if (event.type === "session-unlocked") {
      api.setOutcome("ok");
      api.done();
    }
  },
};
