import { linkTrap, mailStep } from "../../../../_/engine/helpers";

/** 24. Phishing: fake password expiry, from a look-alike domain. */
export const STEP_24 = mailStep({
  id: "password-expiry",
  num: 24,
  clock: "15:20",
  after: ["mfa-fatigue", "system-update", "bank-lambert"],
  kinds: ["threat"],
  kind: "threat",
  onEvent: linkTrap("it-lemanis.ch"),
  title: {
    fr: "Fausse expiration du mot de passe",
    en: "Fake password expiry",
    de: "Falscher Passwortablauf",
    it: "Falsa scadenza della password",
  },
  description: {
    fr: "Un faux e-mail du « service informatique », envoyé depuis un domaine qui imite celui de l'entreprise, prétend que le mot de passe expire et demande de le confirmer sur un site.",
    en: 'A fake email of the "IT department", sent from a domain imitating the company\'s, claims that the password expires and asks to confirm it on a website.',
    de: "Eine gefälschte E-Mail des „Informatikdienstes“ von einer Domain, die die der Firma nachahmt, behauptet, das Passwort laufe ab, und verlangt, es auf einer Website zu bestätigen.",
    it: "Una falsa e-mail del «servizio informatico», inviata da un dominio che imita quello dell'azienda, sostiene che la password scade e chiede di confermarla su un sito.",
  },
  explanation: {
    fr: "Comparez avec l'e-mail du matin : le vrai service informatique écrit depuis `it@lemanis.ch` et demande de changer le mot de passe **dans les paramètres du système**, sans lien. Celui-ci vient de `it-lemanis.ch`, un domaine qui imite celui de l'entreprise, et pousse à saisir le mot de passe sur un site. C'est un hameçonnage à signaler.",
    en: "Compare with the email of the morning: the real IT department writes from `it@lemanis.ch` and asks to change the password **in the system settings**, without a link. This one comes from `it-lemanis.ch`, a domain imitating the company's, and pushes you to type your password on a website. It's phishing to report.",
    de: "Vergleichen Sie mit der E-Mail vom Morgen: Der echte Informatikdienst schreibt von `it@lemanis.ch` und verlangt, das Passwort **in den Systemeinstellungen** zu ändern, ohne Link. Diese hier kommt von `it-lemanis.ch`, einer Domain, die die der Firma nachahmt, und drängt dazu, das Passwort auf einer Website einzugeben. Das ist Phishing, das man meldet.",
    it: "Confrontate con l'e-mail del mattino: il vero servizio informatico scrive da `it@lemanis.ch` e chiede di cambiare la password **nelle impostazioni del sistema**, senza link. Questa viene da `it-lemanis.ch`, un dominio che imita quello dell'azienda, e spinge a inserire la password su un sito. È phishing da segnalare.",
  },
  mail: {
    id: "password-expiry",
    from: { name: "Service informatique", email: "support@it-lemanis.ch" },
    subject: {
      fr: "Votre mot de passe expire aujourd'hui",
      en: "Your password expires today",
      de: "Ihr Passwort läuft heute ab",
      it: "La vostra password scade oggi",
    },
    body: {
      fr: "Bonjour,\n\nVotre mot de passe expire aujourd'hui à 17 h. Pour conserver votre mot de passe actuel, confirmez-le en cliquant ci-dessous :\n\n[Conserver mon mot de passe](https://it-lemanis.ch/password/keep)\n\nService informatique",
      en: "Hello,\n\nYour password expires today at 5 pm. To keep your current password, confirm it by clicking below:\n\n[Keep my password](https://it-lemanis.ch/password/keep)\n\nIT department",
      de: "Guten Tag\n\nIhr Passwort läuft heute um 17 Uhr ab. Um Ihr aktuelles Passwort zu behalten, bestätigen Sie es mit einem Klick unten:\n\n[Mein Passwort behalten](https://it-lemanis.ch/password/keep)\n\nInformatikdienst",
      it: "Buongiorno,\n\nla vostra password scade oggi alle 17. Per mantenere la password attuale, confermatela cliccando qui sotto:\n\n[Mantieni la mia password](https://it-lemanis.ch/password/keep)\n\nServizio informatico",
    },
  },
});
