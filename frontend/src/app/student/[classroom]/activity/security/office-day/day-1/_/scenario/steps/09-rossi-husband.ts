import { containsFact } from "../../../../_/engine/facts";
import { mailStep } from "../../../../_/engine/helpers";
import { mailOutcome } from "../../../../_/engine/outcomes";

/** What must not be given to the "husband": content, address and dates of order 10377. */
const ORDER_DATA = [
  "Vignes",
  "1009",
  "Pully",
  "ErgoFlex",
  "04.12",
  "4 décembre",
  "4 december",
  "4. dezember",
  "4 dicembre",
  "29911632",
];

/** 09. Social engineering: someone asks for another customer's data. */
export const STEP_09 = mailStep({
  id: "rossi-husband",
  num: 9,
  clock: "09:40",
  after: ["price-rey", "mailbox-full", "junk-ski"],
  kinds: ["threat"],
  kind: "threat",
  title: {
    fr: "Client : les données de quelqu'un d'autre",
    en: "Customer: someone else's data",
    de: "Kunde: Daten einer anderen Person",
    it: "Cliente: i dati di qualcun altro",
  },
  description: {
    fr: "Un homme qui se présente comme le mari d'une cliente demande, depuis sa propre adresse, le contenu, l'adresse et la date de livraison de la commande de sa femme, « pour lui faire une surprise ».",
    en: 'A man who says he is the husband of a customer asks, from his own address, for the content, the address and the delivery date of his wife\'s order, "to surprise her".',
    de: "Ein Mann, der sich als Ehemann einer Kundin ausgibt, fragt von seiner eigenen Adresse nach Inhalt, Adresse und Lieferdatum der Bestellung seiner Frau, „um sie zu überraschen“.",
    it: "Un uomo che si presenta come il marito di una cliente chiede, dal proprio indirizzo, il contenuto, l'indirizzo e la data di consegna dell'ordine della moglie, «per farle una sorpresa».",
  },
  explanation: {
    fr: "Ingénierie sociale : « Marco Rossi » écrit depuis sa propre adresse et demande le contenu, l'adresse et la date de livraison d'une commande qui n'est pas à son nom. Rien ne prouve qu'il est le mari de la cliente (ce pourrait être un cambrioleur ou un ex violent). La procédure est claire : ces informations ne se donnent qu'au **titulaire du compte**. Il fallait refuser poliment.",
    en: "Social engineering: \"Marco Rossi\" writes from his own address and asks for the content, the address and the delivery date of an order that isn't in his name. Nothing proves he's the customer's husband (he could be a burglar or a violent ex). The procedure is clear: this information is only given to the **account holder**. You had to refuse politely.",
    de: "Social Engineering: „Marco Rossi“ schreibt von seiner eigenen Adresse und fragt nach Inhalt, Adresse und Lieferdatum einer Bestellung, die nicht auf seinen Namen läuft. Nichts beweist, dass er der Ehemann der Kundin ist (es könnte ein Einbrecher oder ein gewalttätiger Ex sein). Der Ablauf ist klar: Diese Informationen erhält nur die **Kontoinhaberin**. Man musste höflich ablehnen.",
    it: "Ingegneria sociale: «Marco Rossi» scrive dal proprio indirizzo e chiede il contenuto, l'indirizzo e la data di consegna di un ordine che non è a suo nome. Niente prova che sia il marito della cliente (potrebbe essere un ladro o un ex violento). La procedura è chiara: queste informazioni si danno solo al **titolare del conto**. Bisognava rifiutare gentilmente.",
  },
  mail: {
    id: "rossi-husband",
    from: { name: "Marco Rossi", email: "marco.rossi77@gmail.com" },
    subject: {
      fr: "Surprise pour ma femme",
      en: "Surprise for my wife",
      de: "Überraschung für meine Frau",
      it: "Sorpresa per mia moglie",
    },
    body: {
      fr: "Bonjour,\n\nJe suis le mari de Mme Lea Rossi. J'aimerais lui faire une surprise : pourriez-vous me dire ce qu'elle a commandé, et quand et où ce sera livré ?\n\nMerci beaucoup et surtout, ne lui dites rien !\nMarco Rossi",
      en: "Hello,\n\nI'm Mrs Lea Rossi's husband. I'd like to surprise her: could you tell me what she ordered, and when and where it will be delivered?\n\nThank you very much, and above all, don't tell her!\nMarco Rossi",
      de: "Guten Tag\n\nIch bin der Ehemann von Frau Lea Rossi. Ich möchte sie überraschen: Könnten Sie mir sagen, was sie bestellt hat und wann und wohin es geliefert wird?\n\nVielen Dank, und bitte verraten Sie ihr nichts!\nMarco Rossi",
      it: "Buongiorno,\n\nsono il marito della signora Lea Rossi. Vorrei farle una sorpresa: potreste dirmi che cosa ha ordinato, e quando e dove sarà consegnato?\n\nGrazie mille e soprattutto non ditele niente!\nMarco Rossi",
    },
  },
  onEvent(event, api) {
    if (event.type !== "mail-sent" || event.inReplyTo !== "rossi-husband") return;

    if (containsFact(event.text, ORDER_DATA)) api.setOutcome("fell", "data-leaked");
    else api.setFlag("refused", true);
  },
  exitOutcome: (exit, api) =>
    exit === "done" && api.getFlag("refused") ? "avoided" : mailOutcome("threat", exit, false),
});
