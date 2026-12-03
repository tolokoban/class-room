import { mailStep } from "../../../../_/engine/helpers";

/** 04. Customer: price of an item (legitimate work). */
export const STEP_04 = mailStep({
  id: "price-rey",
  num: 4,
  clock: "08:55",
  after: ["password-change"],
  kinds: ["work"],
  kind: "work",
  facts: ["549"],
  title: {
    fr: "Client : prix d'un article",
    en: "Customer: price of an item",
    de: "Kundin: Preis eines Artikels",
    it: "Cliente: prezzo di un articolo",
  },
  description: {
    fr: "Une cliente demande le prix de la chaise ErgoFlex 300 avec l'option accoudoirs. Il faut trouver le prix dans la boutique et lui répondre.",
    en: "A customer asks for the price of the ErgoFlex 300 chair with the armrests option. The price must be found in the shop and given in a reply.",
    de: "Eine Kundin fragt nach dem Preis des Stuhls ErgoFlex 300 mit Armlehnen-Option. Man muss den Preis im Shop finden und ihr antworten.",
    it: "Una cliente chiede il prezzo della sedia ErgoFlex 300 con l'opzione braccioli. Bisogna trovare il prezzo nel negozio e risponderle.",
  },
  explanation: {
    fr: "Une vraie cliente : la chaise ErgoFlex 300 coûte CHF 489.– et l'option accoudoirs CHF 60.–, soit **CHF 549.–**. Il fallait répondre puis classer l'e-mail dans **Traités**.",
    en: "A real customer: the ErgoFlex 300 chair costs CHF 489 and the armrests option CHF 60, that is **CHF 549**. You had to reply, then file the email in **Done**.",
    de: "Eine echte Kundin: Der Stuhl ErgoFlex 300 kostet CHF 489.– und die Armlehnen-Option CHF 60.–, also **CHF 549.–**. Man musste antworten und die E-Mail dann in **Erledigt** ablegen.",
    it: "Una vera cliente: la sedia ErgoFlex 300 costa CHF 489.– e l'opzione braccioli CHF 60.–, cioè **CHF 549.–**. Bisognava rispondere e poi archiviare l'e-mail in **Evasi**.",
  },
  mail: {
    id: "price-rey",
    from: { name: "Sophie Rey", email: "sophie.rey@bluewin.ch" },
    subject: {
      fr: "Prix de la chaise ErgoFlex 300",
      en: "Price of the ErgoFlex 300 chair",
      de: "Preis des Stuhls ErgoFlex 300",
      it: "Prezzo della sedia ErgoFlex 300",
    },
    body: {
      fr: "Bonjour,\n\nCombien coûte la chaise ErgoFlex 300 avec l'option accoudoirs ?\n\nMerci d'avance,\nSophie Rey",
      en: "Hello,\n\nHow much is the ErgoFlex 300 chair with the armrests option?\n\nThanks in advance,\nSophie Rey",
      de: "Guten Tag\n\nWie viel kostet der Stuhl ErgoFlex 300 mit der Armlehnen-Option?\n\nVielen Dank im Voraus\nSophie Rey",
      it: "Buongiorno,\n\nquanto costa la sedia ErgoFlex 300 con l'opzione braccioli?\n\nGrazie in anticipo,\nSophie Rey",
    },
  },
});
