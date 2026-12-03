import { NADIA } from "../../../../_/company/contacts";
import { mailStep } from "../../../../_/engine/helpers";

/** 02. Welcome email from Nadia (legitimate). */
export const STEP_02 = mailStep({
  id: "welcome",
  num: 2,
  clock: "08:35",
  after: ["login"],
  kinds: ["work"],
  kind: "work",
  noReply: true,
  title: {
    fr: "E-mail de bienvenue de Nadia",
    en: "Welcome email from Nadia",
    de: "Willkommens-E-Mail von Nadia",
    it: "E-mail di benvenuto di Nadia",
  },
  description: {
    fr: "Nadia, la responsable, envoie un e-mail de bienvenue qui présente le travail et l'équipe. Il suffit de le lire et de le classer dans « Traités ».",
    en: 'Nadia, the manager, sends a welcome email that presents the job and the team. It only has to be read and filed in "Done".',
    de: "Nadia, die Vorgesetzte, schickt eine Willkommens-E-Mail, die die Arbeit und das Team vorstellt. Man muss sie nur lesen und in „Erledigt“ ablegen.",
    it: "Nadia, la responsabile, invia un'e-mail di benvenuto che presenta il lavoro e il team. Basta leggerla e archiviarla in «Evasi».",
  },
  explanation: {
    fr: "Un e-mail interne légitime : l'expéditrice est votre responsable, l'adresse est celle de l'entreprise, et il ne demande rien de dangereux. Sa place était dans **Traités**.",
    en: "A legitimate internal email: the sender is your manager, the address is the company's, and it asks for nothing dangerous. It belonged in **Done**.",
    de: "Eine legitime interne E-Mail: Die Absenderin ist Ihre Vorgesetzte, die Adresse gehört der Firma, und sie verlangt nichts Gefährliches. Sie gehörte in **Erledigt**.",
    it: "Un'e-mail interna legittima: la mittente è la vostra responsabile, l'indirizzo è quello dell'azienda e non chiede nulla di pericoloso. Il suo posto era in **Evasi**.",
  },
  mail: {
    id: "welcome",
    from: NADIA,
    subject: {
      fr: "Bienvenue dans l'équipe !",
      en: "Welcome to the team!",
      de: "Willkommen im Team!",
      it: "Benvenuta/o nel team!",
    },
    body: {
      fr: `Bonjour Camille,

Bienvenue au service client de Lémanis Ergo ! Aujourd'hui, vous allez répondre aux e-mails de nos clients. Vous trouverez tout ce qu'il faut dans la [boutique](https://shop.lemanis.ch/), le [back-office](https://admin.lemanis.ch/) et l'[intranet](https://intranet.lemanis.ch/).

Je vous présente l'équipe : Luca Ferrari, votre voisin de bureau, et Sarah Pittet, de la comptabilité. Vous les trouverez sur Messenger, comme moi.

N'oubliez pas de changer votre mot de passe provisoire aujourd'hui.

Belle journée,
Nadia Berset
Responsable du service client`,
      en: `Hello Camille,

Welcome to the customer service of Lémanis Ergo! Today, you'll answer the emails of our customers. You'll find everything you need in the [shop](https://shop.lemanis.ch/), the [back-office](https://admin.lemanis.ch/) and the [intranet](https://intranet.lemanis.ch/).

Let me introduce the team: Luca Ferrari, at the desk next to yours, and Sarah Pittet, from accounting. You'll find them on Messenger, like me.

Don't forget to change your temporary password today.

Have a nice day,
Nadia Berset
Customer service manager`,
      de: `Hallo Camille

Willkommen im Kundendienst von Lémanis Ergo! Heute beantworten Sie die E-Mails unserer Kundschaft. Alles Nötige finden Sie im [Shop](https://shop.lemanis.ch/), im [Back-Office](https://admin.lemanis.ch/) und im [Intranet](https://intranet.lemanis.ch/).

Ich stelle Ihnen das Team vor: Luca Ferrari, Ihr Platznachbar, und Sarah Pittet aus der Buchhaltung. Sie finden sie auf Messenger, wie mich.

Vergessen Sie nicht, heute Ihr provisorisches Passwort zu ändern.

Einen schönen Tag
Nadia Berset
Leiterin Kundendienst`,
      it: `Buongiorno Camille,

benvenuta/o al servizio clienti di Lémanis Ergo! Oggi risponderete alle e-mail dei nostri clienti. Troverete tutto il necessario nel [negozio](https://shop.lemanis.ch/), nel [back-office](https://admin.lemanis.ch/) e nell'[intranet](https://intranet.lemanis.ch/).

Vi presento il team: Luca Ferrari, il vostro vicino di scrivania, e Sarah Pittet, della contabilità. Li troverete su Messenger, come me.

Non dimenticate di cambiare oggi la password provvisoria.

Buona giornata,
Nadia Berset
Responsabile del servizio clienti`,
    },
  },
});
