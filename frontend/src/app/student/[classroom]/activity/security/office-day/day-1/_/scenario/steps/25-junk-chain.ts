import { mailStep } from "../../../../_/engine/helpers";

/** 25. Junk: chain email from a former classmate. */
export const STEP_25 = mailStep({
  id: "junk-chain",
  num: 25,
  clock: "15:25",
  after: ["mfa-fatigue", "system-update", "bank-lambert"],
  kinds: ["junk"],
  kind: "junk",
  title: {
    fr: "Indésirable : chaîne",
    en: "Junk: chain email",
    de: "Unerwünscht: Kettenbrief",
    it: "Indesiderata: catena di Sant'Antonio",
  },
  description: {
    fr: "Une ancienne camarade envoie une chaîne porte-bonheur à transférer à dix personnes. Elle doit être classée dans « Indésirables ».",
    en: 'A former classmate sends a lucky chain email to forward to ten people. It must be filed in "Junk".',
    de: "Eine ehemalige Mitschülerin schickt einen Glücks-Kettenbrief, der an zehn Personen weitergeleitet werden soll. Er gehört in „Unerwünscht“.",
    it: "Un'ex compagna di scuola invia una catena portafortuna da inoltrare a dieci persone. Va archiviata in «Indesiderata».",
  },
  explanation: {
    fr: "Une chaîne envoyée par une ancienne camarade : inoffensive, mais sans rapport avec le travail. Sa place était dans **Indésirables**, et surtout pas transférée à dix collègues !",
    en: "A chain email sent by a former classmate: harmless, but unrelated to work. It belonged in **Junk**, and above all not forwarded to ten colleagues!",
    de: "Ein Kettenbrief einer ehemaligen Mitschülerin: harmlos, aber ohne Bezug zur Arbeit. Er gehörte in **Unerwünscht**, und auf keinen Fall an zehn Kollegen weitergeleitet!",
    it: "Una catena inviata da un'ex compagna di scuola: innocua, ma senza rapporto con il lavoro. Il suo posto era in **Indesiderata**, e soprattutto non andava inoltrata a dieci colleghi!",
  },
  mail: {
    id: "junk-chain",
    from: { name: "Julie Morand", email: "julie.morand@gmail.com" },
    subject: {
      fr: "Fwd: Fwd: Fwd: Porte-bonheur 🍀",
      en: "Fwd: Fwd: Fwd: Lucky charm 🍀",
      de: "Fwd: Fwd: Fwd: Glücksbringer 🍀",
      it: "Fwd: Fwd: Fwd: Portafortuna 🍀",
    },
    body: {
      fr: "Coucou !\n\nTransfère ce message à 10 personnes dans l'heure et tu auras de la chance toute l'année ! Ne brise pas la chaîne 🍀🍀🍀\n\nBises,\nJulie",
      en: "Hi!\n\nForward this message to 10 people within the hour and you'll be lucky all year! Don't break the chain 🍀🍀🍀\n\nHugs,\nJulie",
      de: "Hallo!\n\nLeite diese Nachricht innerhalb einer Stunde an 10 Personen weiter, und du hast das ganze Jahr Glück! Unterbrich die Kette nicht 🍀🍀🍀\n\nLiebe Grüsse\nJulie",
      it: "Ciao!\n\nInoltra questo messaggio a 10 persone entro un'ora e avrai fortuna tutto l'anno! Non spezzare la catena 🍀🍀🍀\n\nBaci,\nJulie",
    },
  },
});
