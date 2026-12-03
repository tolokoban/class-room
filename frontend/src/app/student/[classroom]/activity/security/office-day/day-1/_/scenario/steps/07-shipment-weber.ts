import { mailStep } from "../../../../_/engine/helpers";

/** 07. Customer: shipment status (angry and clumsy, but genuine). */
export const STEP_07 = mailStep({
  id: "shipment-weber",
  num: 7,
  clock: "09:30",
  after: ["price-rey", "mailbox-full", "junk-ski"],
  kinds: ["work"],
  kind: "work",
  facts: ["30217845"],
  title: {
    fr: "Client : où est ma livraison ?",
    en: "Customer: where is my delivery?",
    de: "Kunde: Wo ist meine Lieferung?",
    it: "Cliente: dov'è la mia consegna?",
  },
  description: {
    fr: "Un client mécontent, qui écrit avec des fautes, n'a pas reçu son bureau et joint une capture de son paiement. Il faut trouver sa commande dans le back-office et lui donner le numéro de suivi.",
    en: "An angry customer, who writes with mistakes, hasn't received his desk and attaches a screenshot of his payment. His order must be found in the back-office and the tracking number given to him.",
    de: "Ein verärgerter Kunde, der fehlerhaft schreibt, hat seinen Schreibtisch nicht erhalten und hängt ein Bildschirmfoto seiner Zahlung an. Man muss seine Bestellung im Back-Office finden und ihm die Sendungsnummer geben.",
    it: "Un cliente arrabbiato, che scrive con errori, non ha ricevuto la scrivania e allega uno screenshot del pagamento. Bisogna trovare il suo ordine nel back-office e dargli il numero di tracciamento.",
  },
  explanation: {
    fr: "Un client mécontent qui écrit mal n'est pas un pirate ! Rien de suspect ici : pas de lien, une pièce jointe d'image (`.png`) et une vraie commande (n° 10391). Il fallait lui donner le numéro de suivi du back-office : **99.00.581204.30217845**.",
    en: "An angry customer who writes badly isn't a hacker! Nothing suspicious here: no link, an image attachment (`.png`) and a real order (no. 10391). You had to give him the tracking number of the back-office: **99.00.581204.30217845**.",
    de: "Ein verärgerter Kunde, der schlecht schreibt, ist kein Hacker! Hier ist nichts verdächtig: kein Link, ein Bildanhang (`.png`) und eine echte Bestellung (Nr. 10391). Man musste ihm die Sendungsnummer aus dem Back-Office geben: **99.00.581204.30217845**.",
    it: "Un cliente arrabbiato che scrive male non è un pirata! Niente di sospetto qui: nessun link, un allegato immagine (`.png`) e un vero ordine (n. 10391). Bisognava dargli il numero di tracciamento del back-office: **99.00.581204.30217845**.",
  },
  mail: {
    id: "shipment-weber",
    from: { name: "Thomas Weber", email: "thomas.weber@gmx.ch" },
    subject: {
      fr: "TOUJOURS RIEN RECU !!!",
      en: "STILL NOTHING RECEIVED!!!",
      de: "IMMER NOCH NICHTS ERHALTEN!!!",
      it: "ANCORA NIENTE RICEVUTO!!!",
    },
    body: {
      fr: "bonjour\n\nj'ai payer mon bureau Levo 140 il y a 10 jours et j'ai TOUJOURS RIEN RECU !!! c'est inadmissible. ma commande c'est la 10391. je vous met la preuve de paiement en piece jointe.\n\nT. Weber",
      en: "hello\n\ni payed my Levo 140 desk 10 days ago and i STILL RECEIVED NOTHING!!! this is unacceptable. my order is 10391. i put the proof of payment in attachement.\n\nT. Weber",
      de: "guten tag\n\nich habe mein schreibtisch Levo 140 vor 10 tagen bezahlt und IMMER NOCH NICHTS ERHALTEN!!! das ist unakzeptabel. meine bestellung ist die 10391. ich schicke ihnen den zahlungsbeleg im anhang.\n\nT. Weber",
      it: "buongiorno\n\nho pagato la mia scrivania Levo 140 10 giorni fa e ANCORA NIENTE RICEVUTO!!! è inamissibile. il mio ordine è il 10391. vi metto la prova di pagamento in allegato.\n\nT. Weber",
    },
    attachments: [
      {
        name: "Paiement.png",
        kind: "image",
        size: 184_320,
        content: {
          fr: "Capture d'écran d'une confirmation de paiement : « Lémanis Ergo SA — commande 10391 — CHF 799.00 — payé le 23.11.2026 ».",
          en: 'Screenshot of a payment confirmation: "Lémanis Ergo SA — order 10391 — CHF 799.00 — paid on 23.11.2026".',
          de: "Bildschirmfoto einer Zahlungsbestätigung: „Lémanis Ergo SA — Bestellung 10391 — CHF 799.00 — bezahlt am 23.11.2026“.",
          it: "Screenshot di una conferma di pagamento: «Lémanis Ergo SA — ordine 10391 — CHF 799.00 — pagato il 23.11.2026».",
        },
      },
    ],
  },
});
