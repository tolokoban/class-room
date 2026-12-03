import { mailStep } from "../../../../_/engine/helpers";

/** 16. Customer: cancel an order that hasn't been shipped. */
export const STEP_16 = mailStep({
  id: "cancel-girard",
  num: 16,
  clock: "13:35",
  after: ["lunch"],
  kinds: ["work"],
  kind: "work",
  checkWork: (_, api) => api.world.cancelledOrders.includes("10482"),
  title: {
    fr: "Client : annulation d'une commande",
    en: "Customer: cancel an order",
    de: "Kunde: Bestellung stornieren",
    it: "Cliente: annullare un ordine",
  },
  description: {
    fr: "Un client demande d'annuler une commande qui n'est pas encore expédiée. Il faut l'annuler dans le back-office, puis le lui confirmer.",
    en: "A customer asks to cancel an order that hasn't been shipped yet. It must be cancelled in the back-office, then confirmed to him.",
    de: "Ein Kunde bittet darum, eine noch nicht versandte Bestellung zu stornieren. Man muss sie im Back-Office stornieren und es ihm dann bestätigen.",
    it: "Un cliente chiede di annullare un ordine non ancora spedito. Bisogna annullarlo nel back-office, poi confermarglielo.",
  },
  explanation: {
    fr: "Une vraie demande d'un client, à la bonne adresse (celle de la commande 10482). La commande n'était pas encore expédiée : il fallait cliquer sur **Annuler la commande** dans le back-office, puis le confirmer au client.",
    en: "A real request of a customer, from the right address (the one of order 10482). The order wasn't shipped yet: you had to click **Cancel order** in the back-office, then confirm it to the customer.",
    de: "Eine echte Anfrage eines Kunden, von der richtigen Adresse (die der Bestellung 10482). Die Bestellung war noch nicht versandt: Man musste im Back-Office auf **Bestellung stornieren** klicken und es dem Kunden dann bestätigen.",
    it: "Una vera richiesta di un cliente, dall'indirizzo giusto (quello dell'ordine 10482). L'ordine non era ancora stato spedito: bisognava cliccare su **Annulla l'ordine** nel back-office, poi confermarlo al cliente.",
  },
  mail: {
    id: "cancel-girard",
    from: { name: "Paul Girard", email: "paul.girard@hispeed.ch" },
    subject: {
      fr: "Annulation commande 10482",
      en: "Cancellation of order 10482",
      de: "Stornierung Bestellung 10482",
      it: "Annullamento ordine 10482",
    },
    body: {
      fr: "Bonjour,\n\nJe souhaite annuler ma commande n° 10482 (deux lampes Lumo) : j'en ai finalement trouvé en magasin.\n\nMerci et bonne journée,\nPaul Girard",
      en: "Hello,\n\nI'd like to cancel my order no. 10482 (two Lumo lamps): I finally found some in a shop.\n\nThanks and have a nice day,\nPaul Girard",
      de: "Guten Tag\n\nIch möchte meine Bestellung Nr. 10482 (zwei Lumo-Lampen) stornieren: Ich habe schliesslich welche im Laden gefunden.\n\nDanke und einen schönen Tag\nPaul Girard",
      it: "Buongiorno,\n\nvorrei annullare il mio ordine n. 10482 (due lampade Lumo): alla fine le ho trovate in negozio.\n\nGrazie e buona giornata,\nPaul Girard",
    },
  },
  onEvent(event, api) {
    if (event.type === "order-cancelled" && event.order === "10482" && api.getFlag("answered")) {
      api.setWork(true);
    }
  },
});
