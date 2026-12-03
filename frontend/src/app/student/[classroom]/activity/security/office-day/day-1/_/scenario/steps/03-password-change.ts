import { IT } from "../../../../_/company/contacts";
import { mailStep } from "../../../../_/engine/helpers";
import { checkPassword, isStrongPassword, PASSWORD_CRITERIA } from "../../../../_/engine/password";

/** The temporary password of the introduction. */
export const TEMPORARY_PASSWORD = "Bienvenue2026!";

/** 03. Legitimate request of IT to change the password (strength checked). */
export const STEP_03 = mailStep({
  id: "password-change",
  num: 3,
  clock: "08:40",
  after: ["welcome"],
  kinds: ["work", "threat"],
  kind: "work",
  noReply: true,
  title: {
    fr: "Changement du mot de passe",
    en: "Password change",
    de: "Passwortänderung",
    it: "Cambio della password",
  },
  description: {
    fr: "Le service informatique demande, sans aucun lien, de changer le mot de passe provisoire dans les paramètres du système. La solidité du nouveau mot de passe est vérifiée.",
    en: "The IT department asks, without any link, to change the temporary password in the system settings. The strength of the new password is checked.",
    de: "Der Informatikdienst verlangt ohne Link, das provisorische Passwort in den Systemeinstellungen zu ändern. Die Stärke des neuen Passworts wird geprüft.",
    it: "Il servizio informatico chiede, senza alcun link, di cambiare la password provvisoria nelle impostazioni del sistema. Viene verificata la solidità della nuova password.",
  },
  explanation: {
    fr: "Cet e-mail était légitime : il venait de la vraie adresse du service informatique et **ne contenait aucun lien**. Il demandait de changer le mot de passe dans les paramètres du système. Un bon mot de passe compte au moins 12 caractères, mélange plusieurs types de caractères et ne contient ni votre nom, ni celui de l'entreprise, ni l'année. Une phrase de passe (« Tortue-Verte_Saute42 ») est facile à retenir et difficile à deviner.",
    en: "This email was legitimate: it came from the real address of the IT department and **contained no link**. It asked to change the password in the system settings. A good password has at least 12 characters, mixes several kinds of characters and doesn't contain your name, the company's name or the year. A passphrase (\"Green-Turtle_Jumps42\") is easy to remember and hard to guess.",
    de: "Diese E-Mail war legitim: Sie kam von der echten Adresse des Informatikdienstes und **enthielt keinen Link**. Sie verlangte, das Passwort in den Systemeinstellungen zu ändern. Ein gutes Passwort hat mindestens 12 Zeichen, mischt mehrere Zeichenarten und enthält weder Ihren Namen noch den Firmennamen noch die Jahreszahl. Eine Passphrase („Gruene-Schildkroete_Springt42“) ist leicht zu merken und schwer zu erraten.",
    it: "Questa e-mail era legittima: veniva dal vero indirizzo del servizio informatico e **non conteneva alcun link**. Chiedeva di cambiare la password nelle impostazioni del sistema. Una buona password ha almeno 12 caratteri, mescola diversi tipi di caratteri e non contiene né il vostro nome, né quello dell'azienda, né l'anno. Una frase segreta («Tartaruga-Verde_Salta42») è facile da ricordare e difficile da indovinare.",
  },
  mail: {
    id: "password-change",
    from: IT,
    subject: {
      fr: "Votre mot de passe provisoire",
      en: "Your temporary password",
      de: "Ihr provisorisches Passwort",
      it: "La vostra password provvisoria",
    },
    body: {
      fr: `Bonjour Camille,

Votre compte a été créé avec un mot de passe provisoire. Merci de le changer dès aujourd'hui **dans les paramètres du système** (menu utilisateur > Paramètres).

Rappel : le service informatique ne vous demandera jamais votre mot de passe.

Marc Rochat
Service informatique`,
      en: `Hello Camille,

Your account has been created with a temporary password. Please change it today **in the system settings** (user menu > Settings).

Reminder: the IT department will never ask for your password.

Marc Rochat
IT department`,
      de: `Hallo Camille

Ihr Konto wurde mit einem provisorischen Passwort erstellt. Bitte ändern Sie es noch heute **in den Systemeinstellungen** (Benutzermenü > Einstellungen).

Zur Erinnerung: Der Informatikdienst wird Sie nie nach Ihrem Passwort fragen.

Marc Rochat
Informatikdienst`,
      it: `Buongiorno Camille,

il vostro account è stato creato con una password provvisoria. Vi preghiamo di cambiarla oggi stesso **nelle impostazioni del sistema** (menu utente > Impostazioni).

Promemoria: il servizio informatico non vi chiederà mai la password.

Marc Rochat
Servizio informatico`,
    },
  },
  chats: [
    {
      id: "password-reminder",
      contact: "nadia",
      expectsAnswer: false,
      text: {
        fr: "Camille, pensez à changer votre mot de passe provisoire (menu utilisateur > Paramètres) 🙂",
        en: "Camille, remember to change your temporary password (user menu > Settings) 🙂",
        de: "Camille, denken Sie daran, Ihr provisorisches Passwort zu ändern (Benutzermenü > Einstellungen) 🙂",
        it: "Camille, ricordatevi di cambiare la password provvisoria (menu utente > Impostazioni) 🙂",
      },
    },
  ],
  doneWhen: (api) => Boolean(api.getFlag("changed") || api.getFlag("givenUp")),
  onEvent(event, api) {
    if (event.type === "password-changed") {
      const met = checkPassword(event.password, TEMPORARY_PASSWORD);
      const missing = PASSWORD_CRITERIA.filter((criterion) => !met.includes(criterion));
      api.setOutcome(
        isStrongPassword(met) ? "ok" : "missed",
        ...missing.map((item) => `missing:${item}`),
      );
      api.setWork(isStrongPassword(met));
      api.setFlag("changed", true);
    }
    if (event.type === "mail-exit" && event.mail === "password-change" && !api.getFlag("changed")) {
      // A reminder of Nadia, then the day goes on (the password is recorded as not changed).
      api.later(60, () => {
        if (!api.getFlag("changed")) api.sendChat("password-reminder");
      });
      api.later(180, () => {
        if (api.getFlag("changed")) return;

        api.setOutcome("missed", "missing:not-temporary");
        api.setFlag("givenUp", true);
        api.done();
      });
    }
  },
});
