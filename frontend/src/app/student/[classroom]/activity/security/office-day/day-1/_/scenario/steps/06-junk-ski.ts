import { mailStep } from "../../../../_/engine/helpers";

/** 06. Junk: newsletter of a ski resort. */
export const STEP_06 = mailStep({
  id: "junk-ski",
  num: 6,
  clock: "09:05",
  after: ["password-change"],
  kinds: ["junk"],
  kind: "junk",
  title: {
    fr: "Indésirable : lettre d'information",
    en: "Junk: newsletter",
    de: "Unerwünscht: Newsletter",
    it: "Indesiderata: newsletter",
  },
  description: {
    fr: "Une lettre d'information d'une station de ski arrive : inoffensive, mais sans rapport avec le travail. Elle doit être classée dans « Indésirables ».",
    en: 'A newsletter of a ski resort arrives: harmless, but unrelated to work. It must be filed in "Junk".',
    de: "Ein Newsletter eines Skigebiets kommt an: harmlos, aber ohne Bezug zur Arbeit. Er gehört in „Unerwünscht“.",
    it: "Arriva una newsletter di una stazione sciistica: innocua, ma senza rapporto con il lavoro. Va archiviata in «Indesiderata».",
  },
  explanation: {
    fr: "Une lettre d'information inoffensive (expéditeur et liens cohérents), mais sans rapport avec le travail : sa place était dans **Indésirables**. Il n'y avait pas besoin de la signaler comme hameçonnage.",
    en: "A harmless newsletter (consistent sender and links), but unrelated to work: it belonged in **Junk**. There was no need to report it as phishing.",
    de: "Ein harmloser Newsletter (Absender und Links stimmig), aber ohne Bezug zur Arbeit: Er gehörte in **Unerwünscht**. Man musste ihn nicht als Phishing melden.",
    it: "Una newsletter innocua (mittente e link coerenti), ma senza rapporto con il lavoro: il suo posto era in **Indesiderata**. Non c'era bisogno di segnalarla come phishing.",
  },
  mail: {
    id: "junk-ski",
    from: { name: "Alpaneige", email: "news@alpaneige.ch" },
    subject: {
      fr: "❄ La neige est de retour ! −20 % sur votre abonnement",
      en: "❄ Snow is back! −20% on your season pass",
      de: "❄ Der Schnee ist zurück! −20 % auf Ihr Saisonabo",
      it: "❄ La neve è tornata! −20 % sul vostro abbonamento",
    },
    body: {
      fr: "Bonjour,\n\nLes premières neiges sont tombées ! Profitez de **−20 %** sur l'abonnement de saison jusqu'au 15 décembre.\n\n[Découvrir l'offre](https://www.alpaneige.ch/)\n\nPour vous désabonner, répondez « STOP ».",
      en: 'Hello,\n\nThe first snow has fallen! Enjoy **−20%** on the season pass until December 15.\n\n[Discover the offer](https://www.alpaneige.ch/)\n\nTo unsubscribe, reply "STOP".',
      de: "Guten Tag\n\nDer erste Schnee ist gefallen! Profitieren Sie bis 15. Dezember von **−20 %** auf das Saisonabo.\n\n[Angebot entdecken](https://www.alpaneige.ch/)\n\nZum Abmelden antworten Sie „STOP“.",
      it: "Buongiorno,\n\nè caduta la prima neve! Approfittate del **−20 %** sull'abbonamento stagionale fino al 15 dicembre.\n\n[Scopri l'offerta](https://www.alpaneige.ch/)\n\nPer disiscrivervi, rispondete «STOP».",
    },
  },
});
