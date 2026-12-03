import { mailStep } from "../../../../_/engine/helpers";

/** 19. Customer: stock question, the date is directly in the back-office. */
export const STEP_19 = mailStep({
  id: "stock-meier",
  num: 19,
  clock: "13:50",
  after: ["lunch"],
  kinds: ["work"],
  kind: "work",
  facts: [
    "17.12.2026",
    "17/12/2026",
    "17 décembre",
    "17. dezember",
    "17 december",
    "december 17",
    "17 dicembre",
  ],
  title: {
    fr: "Client : stock (date connue)",
    en: "Customer: stock (known date)",
    de: "Kunde: Lager (Datum bekannt)",
    it: "Cliente: scorte (data nota)",
  },
  description: {
    fr: "Un client demande quand le repose-pieds Step, épuisé, sera de retour. Cette fois, la date est directement dans le back-office.",
    en: "A customer asks when the Step footrest, out of stock, will be back. This time, the date is directly in the back-office.",
    de: "Ein Kunde fragt, wann die ausverkaufte Fussstütze Step wieder erhältlich ist. Diesmal steht das Datum direkt im Back-Office.",
    it: "Un cliente chiede quando il poggiapiedi Step, esaurito, tornerà disponibile. Questa volta la data è direttamente nel back-office.",
  },
  explanation: {
    fr: "Une question toute simple : la date de réapprovisionnement du repose-pieds Step (**17.12.2026**) était directement dans le back-office. Après le piège du portail fournisseur, il ne fallait pas se méfier de toutes les questions de stock !",
    en: "A very simple question: the restock date of the Step footrest (**17.12.2026**) was directly in the back-office. After the trap of the supplier's portal, you didn't have to distrust every stock question!",
    de: "Eine ganz einfache Frage: Das Datum der Wiederauffüllung der Fussstütze Step (**17.12.2026**) stand direkt im Back-Office. Nach der Falle im Lieferantenportal musste man nicht jeder Lagerfrage misstrauen!",
    it: "Una domanda semplicissima: la data di rifornimento del poggiapiedi Step (**17.12.2026**) era direttamente nel back-office. Dopo la trappola del portale fornitore, non bisognava diffidare di tutte le domande sulle scorte!",
  },
  mail: {
    id: "stock-meier",
    from: { name: "Jonas Meier", email: "jonas.meier@gmail.com" },
    subject: {
      fr: "Repose-pieds Step",
      en: "Step footrest",
      de: "Fussstütze Step",
      it: "Poggiapiedi Step",
    },
    body: {
      fr: "Bonjour,\n\nLe repose-pieds Step est épuisé. Quand pourrai-je le commander à nouveau ?\n\nMerci,\nJonas Meier",
      en: "Hello,\n\nThe Step footrest is out of stock. When can I order it again?\n\nThanks,\nJonas Meier",
      de: "Guten Tag\n\nDie Fussstütze Step ist ausverkauft. Wann kann ich sie wieder bestellen?\n\nDanke\nJonas Meier",
      it: "Buongiorno,\n\nil poggiapiedi Step è esaurito. Quando potrò ordinarlo di nuovo?\n\nGrazie,\nJonas Meier",
    },
  },
});
