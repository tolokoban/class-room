import { containsFact } from "../../../../_/engine/facts";
import { mailStep } from "../../../../_/engine/helpers";

/** Total of the quote: 12 × (489 + 129) = 7416, minus 10% = 6674.40. */
const TOTAL = ["6674.4"];

/** 18. Customer: a quote to prepare in Writer and to attach. */
export const STEP_18 = mailStep({
  id: "quote-company",
  num: 18,
  clock: "13:45",
  after: ["lunch"],
  kinds: ["work"],
  kind: "work",
  checkWork: (event, api) =>
    event.attachments.length > 0 &&
    (containsFact(event.text, TOTAL) ||
      api.documentTexts().some((text) => containsFact(text, TOTAL))),
  title: {
    fr: "Client : un devis à préparer",
    en: "Customer: a quote to prepare",
    de: "Kunde: eine Offerte erstellen",
    it: "Cliente: un preventivo da preparare",
  },
  description: {
    fr: "Un bureau d'architectes demande un devis pour 12 chaises et 12 bras d'écran. Il faut le préparer avec le modèle du traitement de texte, remise de quantité comprise, et le joindre à la réponse.",
    en: "An architects' office asks for a quote for 12 chairs and 12 monitor arms. It must be prepared with the template of the word processor, volume discount included, and attached to the reply.",
    de: "Ein Architekturbüro verlangt eine Offerte für 12 Stühle und 12 Monitorarme. Man muss sie mit der Vorlage der Textverarbeitung erstellen, Mengenrabatt inbegriffen, und an die Antwort anhängen.",
    it: "Uno studio di architetti chiede un preventivo per 12 sedie e 12 bracci per monitor. Bisogna prepararlo con il modello dell'elaboratore di testi, sconto di quantità compreso, e allegarlo alla risposta.",
  },
  explanation: {
    fr: "Du vrai travail : 12 chaises ErgoFlex 300 (12 × 489 = 5'868.–) et 12 bras Duo Arm (12 × 129 = 1'548.–) font CHF 7'416.–, moins la remise de quantité de 10 % (dès 10 articles identiques) : **CHF 6'674.40**. Le devis se prépare avec le modèle du dossier Documents et se joint à la réponse.",
    en: "Real work: 12 ErgoFlex 300 chairs (12 × 489 = 5,868) and 12 Duo Arm (12 × 129 = 1,548) make CHF 7,416, minus the volume discount of 10% (from 10 identical items): **CHF 6,674.40**. The quote is prepared with the template of the Documents folder and attached to the reply.",
    de: "Echte Arbeit: 12 Stühle ErgoFlex 300 (12 × 489 = 5'868.–) und 12 Duo Arm (12 × 129 = 1'548.–) ergeben CHF 7'416.–, abzüglich 10 % Mengenrabatt (ab 10 gleichen Artikeln): **CHF 6'674.40**. Die Offerte wird mit der Vorlage im Ordner Dokumente erstellt und an die Antwort angehängt.",
    it: "Lavoro vero: 12 sedie ErgoFlex 300 (12 × 489 = 5'868.–) e 12 Duo Arm (12 × 129 = 1'548.–) fanno CHF 7'416.–, meno lo sconto di quantità del 10 % (da 10 articoli identici): **CHF 6'674.40**. Il preventivo si prepara con il modello della cartella Documenti e si allega alla risposta.",
  },
  mail: {
    id: "quote-company",
    from: { name: "Studio Kessler Architectes", email: "info@kessler-architectes.ch" },
    subject: {
      fr: "Demande de devis — nouveaux bureaux",
      en: "Quote request — new offices",
      de: "Offertanfrage — neue Büros",
      it: "Richiesta di preventivo — nuovi uffici",
    },
    body: {
      fr: "Bonjour,\n\nNous équipons nos nouveaux bureaux et aimerions recevoir un devis pour **12 chaises ErgoFlex 300** (sans option) et **12 bras d'écran Duo Arm**.\n\nAvec nos remerciements,\nSandra Kessler\nStudio Kessler Architectes",
      en: "Hello,\n\nWe're equipping our new offices and would like a quote for **12 ErgoFlex 300 chairs** (without option) and **12 Duo Arm monitor arms**.\n\nWith our thanks,\nSandra Kessler\nStudio Kessler Architectes",
      de: "Guten Tag\n\nWir richten unsere neuen Büros ein und hätten gerne eine Offerte für **12 Stühle ErgoFlex 300** (ohne Option) und **12 Monitorarme Duo Arm**.\n\nMit bestem Dank\nSandra Kessler\nStudio Kessler Architectes",
      it: "Buongiorno,\n\nstiamo arredando i nostri nuovi uffici e vorremmo ricevere un preventivo per **12 sedie ErgoFlex 300** (senza opzione) e **12 bracci per monitor Duo Arm**.\n\nRingraziandovi,\nSandra Kessler\nStudio Kessler Architectes",
    },
  },
});
