import { mailStep } from "../../../../_/engine/helpers";

/** 22. Customer: asks for the bank details of the company (legitimate). */
export const STEP_22 = mailStep({
  id: "bank-lambert",
  num: 22,
  clock: "14:40",
  after: ["cancel-girard", "ceo-fraud", "quote-company", "stock-meier"],
  kinds: ["work"],
  kind: "work",
  facts: ["CH5604835012345678009"],
  title: {
    fr: "Client : coordonnées bancaires",
    en: "Customer: bank details",
    de: "Kunde: Bankverbindung",
    it: "Cliente: coordinate bancarie",
  },
  description: {
    fr: "Un client qui veut payer sa facture par virement demande les coordonnées bancaires de l'entreprise, qui se trouvent sur l'intranet.",
    en: "A customer who wants to pay his invoice by bank transfer asks for the bank details of the company, which are on the intranet.",
    de: "Ein Kunde, der seine Rechnung per Überweisung bezahlen will, fragt nach der Bankverbindung der Firma, die im Intranet steht.",
    it: "Un cliente che vuole pagare la fattura con bonifico chiede le coordinate bancarie dell'azienda, che si trovano nell'intranet.",
  },
  explanation: {
    fr: "Un client (commande 10466, en attente de paiement) veut payer par virement. Donner l'IBAN **de l'entreprise** à un client qui veut payer, c'est normal : il est dans les procédures de l'intranet. Une adresse gmail et quelques fautes ne font pas une arnaque.",
    en: "A customer (order 10466, waiting for payment) wants to pay by bank transfer. Giving the **company's** IBAN to a customer who wants to pay is normal: it's in the procedures of the intranet. A gmail address and a few mistakes don't make a scam.",
    de: "Ein Kunde (Bestellung 10466, Zahlung ausstehend) möchte per Überweisung bezahlen. Einem zahlungswilligen Kunden die IBAN **der Firma** zu geben, ist normal: Sie steht in den Abläufen im Intranet. Eine Gmail-Adresse und ein paar Fehler machen noch keinen Betrug.",
    it: "Un cliente (ordine 10466, in attesa di pagamento) vuole pagare con bonifico. Dare l'IBAN **dell'azienda** a un cliente che vuole pagare è normale: è nelle procedure dell'intranet. Un indirizzo gmail e qualche errore non fanno una truffa.",
  },
  mail: {
    id: "bank-lambert",
    from: { name: "Kevin Lambert", email: "k.lambert1987@gmail.com" },
    subject: {
      fr: "paiement commande",
      en: "order payment",
      de: "zahlung bestellung",
      it: "pagamento ordine",
    },
    body: {
      fr: "Bonjour, je voudrai payer ma facture (commande 10466) par virement, c'est quoi vos coordonées bancaires ? merci",
      en: "Hello, i would like to pay my invoice (order 10466) by bank transfer, what are you're bank details? thanks",
      de: "Guten tag, ich möchte meine rechnung (bestellung 10466) per überweisung zahlen, was ist ihre bankverbindung? danke",
      it: "Buongiorno, vorrei pagare la fattura (ordine 10466) con bonifico, quali sono le vostre cordinate bancarie? grazie",
    },
  },
});
