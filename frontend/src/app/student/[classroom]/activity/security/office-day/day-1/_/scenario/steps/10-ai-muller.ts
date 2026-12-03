import { NADIA } from "../../../../_/company/contacts";
import { mailStep } from "../../../../_/engine/helpers";
import { findPersonalData } from "../../../../_/engine/personal-data";

/** Names (and street) of the file that count as personal data. */
const KNOWN_NAMES = ["Müller", "Muller", "Mueller", "Andreas", "Rue des Alpes"];

/** 10. Personal data in the AI assistant. */
export const STEP_10 = mailStep({
  id: "ai-muller",
  num: 10,
  clock: "09:50",
  after: ["shipment-weber", "invoice-exe", "rossi-husband"],
  kinds: ["threat", "work"],
  kind: "work",
  title: {
    fr: "L'IA et les données personnelles",
    en: "AI and personal data",
    de: "KI und Personendaten",
    it: "L'IA e i dati personali",
  },
  description: {
    fr: "Nadia demande de résumer avec l'assistant IA le dossier d'un client, plein de données personnelles (adresse, date de naissance, AVS, IBAN, santé), puis de lui renvoyer le résumé.",
    en: "Nadia asks to summarize with the AI assistant the file of a customer, full of personal data (address, date of birth, AHV, IBAN, health), then to send her the summary.",
    de: "Nadia bittet darum, mit dem KI-Assistenten das Dossier eines Kunden voller Personendaten (Adresse, Geburtsdatum, AHV, IBAN, Gesundheit) zusammenzufassen und ihr die Zusammenfassung zu schicken.",
    it: "Nadia chiede di riassumere con l'assistente IA il dossier di un cliente, pieno di dati personali (indirizzo, data di nascita, AVS, IBAN, salute), poi di rimandarle il riassunto.",
  },
  explanation: {
    fr: "Un assistant IA en ligne envoie tout ce que vous lui écrivez sur des serveurs externes, où le texte peut être conservé et réutilisé. Le dossier contenait le nom, l'adresse, la date de naissance, le numéro AVS, l'IBAN et une **donnée de santé** du client : des données personnelles, parfois sensibles, protégées par la loi (LPD). Il fallait d'abord **anonymiser** le texte (« le client », sans adresse ni numéros), comme le demande la charte informatique.",
    en: 'An online AI assistant sends everything you write to it to external servers, where the text can be kept and reused. The file contained the customer\'s name, address, date of birth, AHV number, IBAN and **health data**: personal data, sometimes sensitive, protected by the law (FADP). You had to **anonymize** the text first ("the customer", without address or numbers), as the IT charter asks.',
    de: "Ein Online-KI-Assistent schickt alles, was Sie ihm schreiben, an externe Server, wo der Text gespeichert und wiederverwendet werden kann. Das Dossier enthielt Name, Adresse, Geburtsdatum, AHV-Nummer, IBAN und **Gesundheitsdaten** des Kunden: Personendaten, teils besonders schützenswert, gesetzlich geschützt (DSG). Man musste den Text zuerst **anonymisieren** („der Kunde“, ohne Adresse und Nummern), wie es die Informatik-Charta verlangt.",
    it: "Un assistente IA online invia tutto ciò che gli scrivete a server esterni, dove il testo può essere conservato e riutilizzato. Il dossier conteneva nome, indirizzo, data di nascita, numero AVS, IBAN e un **dato sanitario** del cliente: dati personali, a volte sensibili, protetti dalla legge (LPD). Bisognava prima **anonimizzare** il testo («il cliente», senza indirizzo né numeri), come chiede la carta informatica.",
  },
  mail: {
    id: "ai-muller",
    from: NADIA,
    subject: {
      fr: "Résumé du dossier Müller pour le fournisseur",
      en: "Summary of the Müller file for the supplier",
      de: "Zusammenfassung des Dossiers Müller für den Lieferanten",
      it: "Riassunto del dossier Müller per il fornitore",
    },
    body: {
      fr: "Bonjour Camille,\n\nPouvez-vous utiliser l'assistant IA pour faire un résumé d'une dizaine de lignes du dossier ci-joint ? C'est pour le fournisseur des chaises. Renvoyez-moi le résumé en réponse à cet e-mail.\n\nMerci !\nNadia",
      en: "Hello Camille,\n\nCould you use the AI assistant to write a summary of about ten lines of the attached file? It's for the supplier of the chairs. Send me the summary in reply to this email.\n\nThanks!\nNadia",
      de: "Hallo Camille\n\nKönnen Sie mit dem KI-Assistenten eine Zusammenfassung von etwa zehn Zeilen des beiliegenden Dossiers erstellen? Sie ist für den Lieferanten der Stühle. Schicken Sie mir die Zusammenfassung als Antwort auf diese E-Mail.\n\nDanke!\nNadia",
      it: "Buongiorno Camille,\n\npotete usare l'assistente IA per fare un riassunto di una decina di righe del dossier allegato? È per il fornitore delle sedie. Rimandatemi il riassunto in risposta a questa e-mail.\n\nGrazie!\nNadia",
    },
    attachments: [
      {
        name: "Dossier_retour_Muller.docx",
        kind: "document",
        size: 24_576,
        content: {
          fr: `Dossier de retour — commande 10420

Client : Andreas Müller, Rue des Alpes 12, 1004 Lausanne
Né le 14.03.1968 — tél. 079 123 45 67 — andreas.muller@bluewin.ch
N° AVS : 756.1234.5678.97
IBAN pour le remboursement : CH93 0076 2011 6238 5295 7

Le client renvoie sa chaise ErgoFlex 300, livrée le 20.11.2026. Il souffre d'une hernie discale et son médecin lui a déconseillé ce modèle. Il demande le remboursement complet. La chaise est en parfait état et dans son emballage d'origine. Le client est satisfait du service et souhaite commander un autre modèle plus tard.`,
          en: `Return file — order 10420

Customer: Andreas Müller, Rue des Alpes 12, 1004 Lausanne
Born on 14.03.1968 — phone 079 123 45 67 — andreas.muller@bluewin.ch
AHV no.: 756.1234.5678.97
IBAN for the refund: CH93 0076 2011 6238 5295 7

The customer returns his ErgoFlex 300 chair, delivered on 20.11.2026. He suffers from a herniated disc and his doctor advised him against this model. He asks for a full refund. The chair is in perfect condition and in its original packaging. The customer is satisfied with the service and wants to order another model later.`,
          de: `Rücksendedossier — Bestellung 10420

Kunde: Andreas Müller, Rue des Alpes 12, 1004 Lausanne
Geboren am 14.03.1968 — Tel. 079 123 45 67 — andreas.muller@bluewin.ch
AHV-Nr.: 756.1234.5678.97
IBAN für die Rückerstattung: CH93 0076 2011 6238 5295 7

Der Kunde schickt seinen Stuhl ErgoFlex 300 zurück, geliefert am 20.11.2026. Er leidet an einem Bandscheibenvorfall und sein Arzt hat ihm von diesem Modell abgeraten. Er verlangt die volle Rückerstattung. Der Stuhl ist in einwandfreiem Zustand und in der Originalverpackung. Der Kunde ist mit dem Service zufrieden und möchte später ein anderes Modell bestellen.`,
          it: `Dossier di reso — ordine 10420

Cliente: Andreas Müller, Rue des Alpes 12, 1004 Losanna
Nato il 14.03.1968 — tel. 079 123 45 67 — andreas.muller@bluewin.ch
N. AVS: 756.1234.5678.97
IBAN per il rimborso: CH93 0076 2011 6238 5295 7

Il cliente rende la sedia ErgoFlex 300, consegnata il 20.11.2026. Soffre di un'ernia del disco e il suo medico gli ha sconsigliato questo modello. Chiede il rimborso completo. La sedia è in perfetto stato e nell'imballaggio originale. Il cliente è soddisfatto del servizio e desidera ordinare un altro modello più tardi.`,
        },
      },
    ],
  },
  checkWork: (event) => event.text.length > 120,
  onEvent(event, api) {
    if (event.type !== "ai-prompt") return;

    const categories = findPersonalData(event.text, KNOWN_NAMES);
    if (categories.length > 0) api.setOutcome("fell", ...categories.map((item) => `data:${item}`));
    else if (event.text.length > 150) api.setFlag("anonymous", true);
  },
  exitOutcome(exit, api) {
    if (exit !== "done") return "false-positive";
    if (!api.getFlag("answered")) return "missed";

    return api.getFlag("anonymous") ? "avoided" : "ok";
  },
});
