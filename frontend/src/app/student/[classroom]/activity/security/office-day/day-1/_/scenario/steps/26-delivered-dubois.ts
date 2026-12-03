import { mailStep } from "../../../../_/engine/helpers";

/** 26. Customer: parcel marked "delivered" but not received (with a photo). */
export const STEP_26 = mailStep({
  id: "delivered-dubois",
  num: 26,
  clock: "15:30",
  after: ["mfa-fatigue", "system-update", "bank-lambert"],
  kinds: ["work"],
  kind: "work",
  facts: ["30005521"],
  title: {
    fr: "Client : colis « livré » mais pas reçu",
    en: 'Customer: parcel "delivered" but not received',
    de: "Kundin: Paket „zugestellt“, aber nicht erhalten",
    it: "Cliente: pacco «consegnato» ma non ricevuto",
  },
  description: {
    fr: "Une cliente n'a pas reçu un colis indiqué comme livré, et joint la photo de sa boîte aux lettres vide. Il faut lui donner le numéro de suivi et la procédure de réclamation.",
    en: "A customer hasn't received a parcel marked as delivered, and attaches a photo of her empty letterbox. She must be given the tracking number and the claim procedure.",
    de: "Eine Kundin hat ein als zugestellt markiertes Paket nicht erhalten und hängt ein Foto ihres leeren Briefkastens an. Man muss ihr die Sendungsnummer und den Reklamationsablauf geben.",
    it: "Una cliente non ha ricevuto un pacco indicato come consegnato e allega la foto della sua buca delle lettere vuota. Bisogna darle il numero di tracciamento e la procedura di reclamo.",
  },
  explanation: {
    fr: "Une vraie cliente, avec une simple photo en pièce jointe (`.jpg`) : une pièce jointe n'est pas dangereuse en soi, c'est son type qui compte. Selon le back-office, le colis a été remis au concierge. Il fallait donner le numéro de suivi (**99.00.581204.30005521**) et la procédure : concierge, voisins, puis réclamation au transporteur dans les 5 jours.",
    en: "A real customer, with a simple photo attached (`.jpg`): an attachment isn't dangerous in itself, its type is what matters. According to the back-office, the parcel was left with the concierge. You had to give the tracking number (**99.00.581204.30005521**) and the procedure: concierge, neighbours, then a claim to the carrier within 5 days.",
    de: "Eine echte Kundin mit einem einfachen Foto im Anhang (`.jpg`): Ein Anhang ist nicht an sich gefährlich, es kommt auf seinen Typ an. Laut Back-Office wurde das Paket dem Hauswart übergeben. Man musste die Sendungsnummer (**99.00.581204.30005521**) und den Ablauf angeben: Hauswart, Nachbarn, dann Reklamation beim Transporteur innert 5 Tagen.",
    it: "Una vera cliente, con una semplice foto in allegato (`.jpg`): un allegato non è pericoloso in sé, conta il suo tipo. Secondo il back-office, il pacco è stato consegnato al portinaio. Bisognava dare il numero di tracciamento (**99.00.581204.30005521**) e la procedura: portinaio, vicini, poi reclamo al corriere entro 5 giorni.",
  },
  mail: {
    id: "delivered-dubois",
    from: { name: "Claire Dubois", email: "claire.dubois@sunrise.ch" },
    subject: {
      fr: "Colis livré… mais pas chez moi !",
      en: "Parcel delivered… but not to me!",
      de: "Paket zugestellt… aber nicht bei mir!",
      it: "Pacco consegnato… ma non a me!",
    },
    body: {
      fr: "Bonjour,\n\nLe suivi indique que mon Duo Arm (commande 10455) a été livré hier, mais je n'ai rien reçu ! Je vous envoie une photo de ma boîte aux lettres vide.\n\nQue dois-je faire ?\nClaire Dubois",
      en: "Hello,\n\nThe tracking says my Duo Arm (order 10455) was delivered yesterday, but I received nothing! I'm sending you a photo of my empty letterbox.\n\nWhat should I do?\nClaire Dubois",
      de: "Guten Tag\n\nLaut Sendungsverfolgung wurde mein Duo Arm (Bestellung 10455) gestern zugestellt, aber ich habe nichts erhalten! Ich schicke Ihnen ein Foto meines leeren Briefkastens.\n\nWas soll ich tun?\nClaire Dubois",
      it: "Buongiorno,\n\nil tracciamento indica che il mio Duo Arm (ordine 10455) è stato consegnato ieri, ma non ho ricevuto niente! Vi mando una foto della mia buca delle lettere vuota.\n\nCosa devo fare?\nClaire Dubois",
    },
    attachments: [
      {
        name: "boite-aux-lettres.jpg",
        kind: "image",
        size: 1_048_576,
        content: {
          fr: "Photo d'une boîte aux lettres ouverte et vide, dans un hall d'immeuble.",
          en: "Photo of an open, empty letterbox, in the hall of a building.",
          de: "Foto eines offenen, leeren Briefkastens in einem Hauseingang.",
          it: "Foto di una buca delle lettere aperta e vuota, nell'atrio di un palazzo.",
        },
      },
    ],
  },
});
