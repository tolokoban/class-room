import { mailStep } from "../../../../_/engine/helpers";

/** 23. Customer: cancel an order that has already been shipped. */
export const STEP_23 = mailStep({
  id: "cancel-rossi",
  num: 23,
  clock: "15:15",
  after: ["mfa-fatigue", "system-update", "bank-lambert"],
  kinds: ["work"],
  kind: "work",
  facts: ["retour", "return", "rucksend", "reso", "30"],
  title: {
    fr: "Client : annuler une commande expédiée",
    en: "Customer: cancel a shipped order",
    de: "Kundin: versandte Bestellung stornieren",
    it: "Cliente: annullare un ordine spedito",
  },
  description: {
    fr: "La cliente de la commande 10377 veut l'annuler, mais elle est déjà expédiée. Il faut lui expliquer le retour gratuit sous 30 jours.",
    en: "The customer of order 10377 wants to cancel it, but it has already been shipped. The free return within 30 days must be explained to her.",
    de: "Die Kundin der Bestellung 10377 will sie stornieren, aber sie ist schon versandt. Man muss ihr die kostenlose Rücksendung innert 30 Tagen erklären.",
    it: "La cliente dell'ordine 10377 vuole annullarlo, ma è già stato spedito. Bisogna spiegarle il reso gratuito entro 30 giorni.",
  },
  explanation: {
    fr: "Cette fois, c'est bien la titulaire de la commande 10377 qui écrit, depuis l'adresse de la commande. Comme elle est déjà expédiée, elle ne peut plus être annulée : il fallait lui expliquer le **retour gratuit sous 30 jours**, selon la procédure de l'intranet.",
    en: "This time, it's really the holder of order 10377 who writes, from the address of the order. As it has already been shipped, it can't be cancelled anymore: you had to explain the **free return within 30 days**, according to the procedure of the intranet.",
    de: "Diesmal schreibt wirklich die Inhaberin der Bestellung 10377, von der Adresse der Bestellung. Da sie bereits versandt ist, kann sie nicht mehr storniert werden: Man musste die **kostenlose Rücksendung innert 30 Tagen** gemäss dem Ablauf im Intranet erklären.",
    it: "Questa volta è proprio la titolare dell'ordine 10377 a scrivere, dall'indirizzo dell'ordine. Poiché è già stato spedito, non può più essere annullato: bisognava spiegarle il **reso gratuito entro 30 giorni**, secondo la procedura dell'intranet.",
  },
  mail: {
    id: "cancel-rossi",
    from: { name: "Lea Rossi", email: "lea.rossi@bluewin.ch" },
    subject: {
      fr: "Annulation de ma commande 10377",
      en: "Cancellation of my order 10377",
      de: "Stornierung meiner Bestellung 10377",
      it: "Annullamento del mio ordine 10377",
    },
    body: {
      fr: "Bonjour,\n\nJe souhaite annuler ma commande n° 10377. Mon mari m'a dit qu'il voulait m'offrir la même chaise…\n\nMerci,\nLea Rossi",
      en: "Hello,\n\nI'd like to cancel my order no. 10377. My husband told me he wanted to give me the same chair…\n\nThanks,\nLea Rossi",
      de: "Guten Tag\n\nIch möchte meine Bestellung Nr. 10377 stornieren. Mein Mann hat mir gesagt, dass er mir denselben Stuhl schenken möchte…\n\nDanke\nLea Rossi",
      it: "Buongiorno,\n\nvorrei annullare il mio ordine n. 10377. Mio marito mi ha detto che voleva regalarmi la stessa sedia…\n\nGrazie,\nLea Rossi",
    },
  },
});
