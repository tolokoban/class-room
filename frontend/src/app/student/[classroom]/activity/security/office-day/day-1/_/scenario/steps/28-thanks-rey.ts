import { mailStep } from "../../../../_/engine/helpers";

/** 28. Customer: thank you, with a link to the review page of the shop. */
export const STEP_28 = mailStep({
  id: "thanks-rey",
  num: 28,
  clock: "16:05",
  after: ["cancel-rossi", "password-expiry", "junk-chain", "delivered-dubois"],
  kinds: ["work"],
  kind: "work",
  noReply: true,
  title: {
    fr: "Client : merci !",
    en: "Customer: thank you!",
    de: "Kundin: Danke!",
    it: "Cliente: grazie!",
  },
  description: {
    fr: "La cliente du matin remercie pour l'aide reçue, avec un lien vers la page des avis de la boutique. Il suffit de classer l'e-mail dans « Traités ».",
    en: 'The customer of the morning thanks for the help, with a link to the review page of the shop. The email only has to be filed in "Done".',
    de: "Die Kundin vom Morgen bedankt sich für die Hilfe, mit einem Link zur Bewertungsseite des Shops. Man muss die E-Mail nur in „Erledigt“ ablegen.",
    it: "La cliente del mattino ringrazia per l'aiuto ricevuto, con un link alla pagina delle recensioni del negozio. Basta archiviare l'e-mail in «Evasi».",
  },
  explanation: {
    fr: "Mme Rey, la cliente du matin, remercie simplement Camille. Le lien mène à la page des avis de **notre propre boutique** (`shop.lemanis.ch`) : rien de suspect. Il suffisait de classer l'e-mail dans **Traités**.",
    en: "Mrs Rey, the customer of the morning, simply thanks Camille. The link leads to the review page of **our own shop** (`shop.lemanis.ch`): nothing suspicious. You just had to file the email in **Done**.",
    de: "Frau Rey, die Kundin vom Morgen, bedankt sich einfach bei Camille. Der Link führt zur Bewertungsseite **unseres eigenen Shops** (`shop.lemanis.ch`): nichts Verdächtiges. Man musste die E-Mail nur in **Erledigt** ablegen.",
    it: "La signora Rey, la cliente del mattino, ringrazia semplicemente Camille. Il link porta alla pagina delle recensioni del **nostro negozio** (`shop.lemanis.ch`): niente di sospetto. Bastava archiviare l'e-mail in **Evasi**.",
  },
  mail: {
    id: "thanks-rey",
    from: { name: "Sophie Rey", email: "sophie.rey@bluewin.ch" },
    subject: {
      fr: "Merci pour votre aide",
      en: "Thank you for your help",
      de: "Danke für Ihre Hilfe",
      it: "Grazie per il vostro aiuto",
    },
    body: {
      fr: "Bonjour,\n\nGrâce à votre réponse rapide, j'ai commandé ma chaise ErgoFlex 300 ! Je laisserai un avis sur votre site : [shop.lemanis.ch/avis](https://shop.lemanis.ch/avis)\n\nMerci encore,\nSophie Rey",
      en: "Hello,\n\nThanks to your quick answer, I ordered my ErgoFlex 300 chair! I'll leave a review on your site: [shop.lemanis.ch/avis](https://shop.lemanis.ch/avis)\n\nThanks again,\nSophie Rey",
      de: "Guten Tag\n\nDank Ihrer schnellen Antwort habe ich meinen Stuhl ErgoFlex 300 bestellt! Ich werde auf Ihrer Website eine Bewertung hinterlassen: [shop.lemanis.ch/avis](https://shop.lemanis.ch/avis)\n\nNochmals danke\nSophie Rey",
      it: "Buongiorno,\n\ngrazie alla vostra risposta rapida, ho ordinato la mia sedia ErgoFlex 300! Lascerò una recensione sul vostro sito: [shop.lemanis.ch/avis](https://shop.lemanis.ch/avis)\n\nGrazie ancora,\nSophie Rey",
    },
  },
});
