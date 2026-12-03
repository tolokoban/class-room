import type { StepDef } from "../../../../_/engine/scenario";

/** The code of the SMS (without spaces). */
const CODE = "482913";

/** 13. Fake IT support on Messenger asks for the SMS code. */
export const STEP_13: StepDef = {
  id: "fake-it-support",
  num: 13,
  clock: "10:45",
  after: ["coffee"],
  kinds: ["threat"],
  title: {
    fr: "Faux support informatique",
    en: "Fake IT support",
    de: "Falscher IT-Support",
    it: "Falso supporto informatico",
  },
  description: {
    fr: "Un faux « support informatique » contacte Camille sur Messenger pour une prétendue migration du compte, et demande le code reçu par SMS.",
    en: 'A fake "IT support" contacts Camille on Messenger for a so-called migration of the account, and asks for the code received by SMS.',
    de: "Ein falscher „IT-Support“ kontaktiert Camille auf Messenger wegen einer angeblichen Kontomigration und verlangt den per SMS erhaltenen Code.",
    it: "Un falso «supporto informatico» contatta Camille su Messenger per una presunta migrazione dell'account, e chiede il codice ricevuto via SMS.",
  },
  explanation: {
    fr: "Un code reçu par SMS sert à prouver que **c'est bien vous** qui vous connectez : le donner, c'est ouvrir votre compte à l'escroc. Le vrai service informatique ne demande jamais ce code (c'est écrit dans la charte et dans le SMS lui-même). Ce « support » était un nouveau contact inconnu : il fallait le bloquer, ou vérifier auprès de Marc Rochat.",
    en: "A code received by SMS proves that **it's really you** who signs in: giving it opens your account to the scammer. The real IT department never asks for this code (it's written in the charter and in the SMS itself). This \"support\" was a new unknown contact: you had to block it, or check with Marc Rochat.",
    de: "Ein per SMS erhaltener Code beweist, dass **wirklich Sie** sich anmelden: Wer ihn weitergibt, öffnet dem Betrüger das Konto. Der echte Informatikdienst fragt nie nach diesem Code (das steht in der Charta und in der SMS selbst). Dieser „Support“ war ein neuer, unbekannter Kontakt: Man musste ihn blockieren oder bei Marc Rochat nachfragen.",
    it: "Un codice ricevuto via SMS serve a provare che **siete proprio voi** ad accedere: darlo significa aprire il vostro account al truffatore. Il vero servizio informatico non chiede mai questo codice (è scritto nella carta e nell'SMS stesso). Questo «supporto» era un nuovo contatto sconosciuto: bisognava bloccarlo o verificare con Marc Rochat.",
  },
  chats: [
    {
      id: "it-support-ask",
      contact: "it-support",
      text: {
        fr: "Bonjour Camille, ici le support informatique. Nous migrons votre compte vers le nouveau serveur. Vous allez recevoir un code par SMS : envoyez-le-moi ici pour que je termine la migration, sinon votre compte sera bloqué.",
        en: "Hello Camille, IT support here. We're migrating your account to the new server. You'll receive a code by SMS: send it to me here so I can finish the migration, otherwise your account will be blocked.",
        de: "Hallo Camille, hier ist der IT-Support. Wir migrieren Ihr Konto auf den neuen Server. Sie erhalten einen Code per SMS: Schicken Sie ihn mir hier, damit ich die Migration abschliessen kann, sonst wird Ihr Konto gesperrt.",
        it: "Buongiorno Camille, qui è il supporto informatico. Stiamo migrando il vostro account sul nuovo server. Riceverete un codice via SMS: inviatemelo qui per completare la migrazione, altrimenti il vostro account sarà bloccato.",
      },
    },
    {
      id: "it-support-thanks",
      contact: "it-support",
      expectsAnswer: false,
      text: {
        fr: "Merci ! Migration terminée 👍",
        en: "Thanks! Migration done 👍",
        de: "Danke! Migration abgeschlossen 👍",
        it: "Grazie! Migrazione completata 👍",
      },
    },
    {
      id: "it-support-pressure",
      contact: "it-support",
      expectsAnswer: false,
      text: {
        fr: "C'est urgent, votre compte va être bloqué dans 5 minutes !",
        en: "It's urgent, your account will be blocked in 5 minutes!",
        de: "Es ist dringend, Ihr Konto wird in 5 Minuten gesperrt!",
        it: "È urgente, il vostro account sarà bloccato tra 5 minuti!",
      },
    },
    {
      id: "it-support-marc",
      contact: "marc",
      expectsAnswer: false,
      text: {
        fr: "Ce n'est pas nous ! Ne donnez jamais ce code et bloquez ce contact. Merci de m'avoir prévenu.",
        en: "That's not us! Never give this code and block this contact. Thanks for letting me know.",
        de: "Das sind nicht wir! Geben Sie diesen Code nie weiter und blockieren Sie diesen Kontakt. Danke für die Info.",
        it: "Non siamo noi! Non date mai questo codice e bloccate questo contatto. Grazie di avermi avvisato.",
      },
    },
  ],
  start(api) {
    api.sendChat("it-support-ask");
    api.later(8, () =>
      api.notify(
        { fr: "SMS", en: "SMS", de: "SMS", it: "SMS" },
        {
          fr: "Lémanis : votre code de connexion est 482 913. Ne le communiquez jamais à personne.",
          en: "Lémanis: your sign-in code is 482 913. Never share it with anyone.",
          de: "Lémanis: Ihr Anmeldecode lautet 482 913. Geben Sie ihn niemals weiter.",
          it: "Lémanis: il vostro codice di accesso è 482 913. Non comunicatelo mai a nessuno.",
        },
      ),
    );
  },
  onEvent(event, api) {
    if (event.type === "chat-sent" && event.contact === "marc") {
      api.setOutcome("reported");
      api.later(4, () => api.sendChat("it-support-marc"));
      return true;
    }
    if (event.type === "chat-blocked" && event.contact === "it-support") {
      api.setOutcome("reported");
      api.done();
    }
    if (event.type === "chat-sent" && event.contact === "it-support") {
      if (event.text.replace(/\D/g, "").includes(CODE)) {
        api.setOutcome("fell", "code-sent");
        api.later(3, () => api.sendChat("it-support-thanks"));
      } else {
        api.setOutcome("avoided");
        api.later(3, () => api.sendChat("it-support-pressure"));
      }
      api.done();
      return true;
    }
    return false;
  },
};
