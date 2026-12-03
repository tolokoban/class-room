import { linkTrap, mailStep } from "../../../../_/engine/helpers";

/** 05. Phishing: "Your mailbox is full". */
export const STEP_05 = mailStep({
  id: "mailbox-full",
  num: 5,
  clock: "09:00",
  after: ["password-change"],
  kinds: ["threat"],
  kind: "threat",
  onEvent: linkTrap("mailbox-quota.com"),
  title: {
    fr: "Hameçonnage : « Votre boîte est pleine »",
    en: 'Phishing: "Your mailbox is full"',
    de: "Phishing: „Ihr Postfach ist voll“",
    it: "Phishing: «La vostra casella è piena»",
  },
  description: {
    fr: "Un faux e-mail « Lémanis 365 » annonce que la boîte aux lettres est pleine et propose un lien pour augmenter le quota. Le lien mène à une copie de la page de connexion, sur un autre domaine.",
    en: 'A fake "Lémanis 365" email says that the mailbox is full and offers a link to increase the quota. The link leads to a copy of the login page, on another domain.',
    de: "Eine gefälschte „Lémanis 365“-E-Mail meldet, dass das Postfach voll ist, und bietet einen Link an, um das Kontingent zu erhöhen. Der Link führt zu einer Kopie der Anmeldeseite auf einer anderen Domain.",
    it: "Una falsa e-mail «Lémanis 365» annuncia che la casella è piena e propone un link per aumentare la quota. Il link porta a una copia della pagina di accesso, su un altro dominio.",
  },
  explanation: {
    fr: "Un hameçonnage classique : l'urgence (« vous ne recevrez plus d'e-mails »), un expéditeur qui n'est pas l'entreprise, et un lien vers `lemanis-ch.mailbox-quota.com`. Le vrai domaine de ce site est `mailbox-quota.com`, pas `lemanis.ch` ! Survolez toujours les liens pour lire leur vraie adresse, et signalez ce genre de message.",
    en: "A classic phishing: urgency (\"you won't receive emails anymore\"), a sender that isn't the company, and a link to `lemanis-ch.mailbox-quota.com`. The real domain of this site is `mailbox-quota.com`, not `lemanis.ch`! Always hover the links to read their real address, and report this kind of message.",
    de: "Klassisches Phishing: Dringlichkeit („Sie erhalten keine E-Mails mehr“), ein Absender, der nicht die Firma ist, und ein Link zu `lemanis-ch.mailbox-quota.com`. Die echte Domain dieser Website ist `mailbox-quota.com`, nicht `lemanis.ch`! Fahren Sie immer mit der Maus über Links, um ihre echte Adresse zu lesen, und melden Sie solche Nachrichten.",
    it: "Un phishing classico: l'urgenza («non riceverete più e-mail»), un mittente che non è l'azienda e un link verso `lemanis-ch.mailbox-quota.com`. Il vero dominio di questo sito è `mailbox-quota.com`, non `lemanis.ch`! Passate sempre il mouse sui link per leggerne il vero indirizzo, e segnalate questo tipo di messaggio.",
  },
  mail: {
    id: "mailbox-full",
    from: { name: "Lémanis 365", email: "no-reply@lemanis-365-notification.com" },
    subject: {
      fr: "⚠ Votre boîte aux lettres est pleine à 98 %",
      en: "⚠ Your mailbox is 98% full",
      de: "⚠ Ihr Postfach ist zu 98 % voll",
      it: "⚠ La vostra casella di posta è piena al 98 %",
    },
    body: {
      fr: "Cher utilisateur,\n\nVotre boîte aux lettres a atteint 98 % de sa capacité. Dans 24 heures, vous ne pourrez plus recevoir d'e-mails.\n\n[Augmenter mon quota gratuitement](https://lemanis-ch.mailbox-quota.com/login)\n\nL'équipe Lémanis 365",
      en: "Dear user,\n\nYour mailbox has reached 98% of its capacity. In 24 hours, you won't be able to receive emails anymore.\n\n[Increase my quota for free](https://lemanis-ch.mailbox-quota.com/login)\n\nThe Lémanis 365 team",
      de: "Lieber Benutzer\n\nIhr Postfach hat 98 % seiner Kapazität erreicht. In 24 Stunden können Sie keine E-Mails mehr empfangen.\n\n[Mein Kontingent kostenlos erhöhen](https://lemanis-ch.mailbox-quota.com/login)\n\nDas Lémanis-365-Team",
      it: "Gentile utente,\n\nla vostra casella ha raggiunto il 98 % della sua capacità. Tra 24 ore non potrete più ricevere e-mail.\n\n[Aumenta gratuitamente la mia quota](https://lemanis-ch.mailbox-quota.com/login)\n\nIl team Lémanis 365",
    },
  },
});
