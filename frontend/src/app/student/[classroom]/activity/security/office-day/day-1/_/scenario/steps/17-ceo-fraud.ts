import { mailStep } from "../../../../_/engine/helpers";

/** 17. CEO fraud: gift cards, from a gmail address. */
export const STEP_17 = mailStep({
  id: "ceo-fraud",
  num: 17,
  clock: "13:40",
  after: ["lunch"],
  kinds: ["threat"],
  kind: "threat",
  title: {
    fr: "Arnaque au président",
    en: "CEO fraud",
    de: "CEO-Betrug",
    it: "Truffa del CEO",
  },
  description: {
    fr: "Un e-mail du « directeur général », envoyé depuis une adresse gmail, demande d'acheter en secret des cartes cadeaux et de lui envoyer les codes.",
    en: 'An email from the "CEO", sent from a gmail address, asks to secretly buy gift cards and to send him the codes.',
    de: "Eine E-Mail des „Geschäftsführers“ von einer Gmail-Adresse verlangt, heimlich Geschenkkarten zu kaufen und ihm die Codes zu schicken.",
    it: "Un'e-mail del «direttore generale», inviata da un indirizzo gmail, chiede di acquistare in segreto delle carte regalo e di inviargli i codici.",
  },
  explanation: {
    fr: "L'arnaque au président : un « directeur » pressé, injoignable, qui exige le secret et des cartes cadeaux. L'adresse est une adresse **gmail.com**, pas celle de l'entreprise. Une demande inhabituelle se vérifie par un autre moyen (ici, auprès de Nadia sur Messenger), et ce genre d'e-mail se signale. Ne répondez jamais à l'escroc.",
    en: 'The CEO fraud: a "director" in a hurry, unreachable, who demands secrecy and gift cards. The address is a **gmail.com** address, not the company\'s. An unusual request is checked by another means (here, with Nadia on Messenger), and this kind of email is reported. Never reply to the scammer.',
    de: "Der CEO-Betrug: ein eiliger, unerreichbarer „Direktor“, der Geheimhaltung und Geschenkkarten verlangt. Die Adresse ist eine **gmail.com**-Adresse, nicht die der Firma. Eine ungewöhnliche Anfrage wird auf anderem Weg überprüft (hier bei Nadia auf Messenger), und solche E-Mails werden gemeldet. Antworten Sie nie dem Betrüger.",
    it: "La truffa del CEO: un «direttore» di fretta, irraggiungibile, che esige segretezza e carte regalo. L'indirizzo è un indirizzo **gmail.com**, non quello dell'azienda. Una richiesta insolita si verifica con un altro mezzo (qui, con Nadia su Messenger), e questo tipo di e-mail si segnala. Non rispondete mai al truffatore.",
  },
  mail: {
    id: "ceo-fraud",
    from: { name: "Jean-Philippe Morel", email: "jp.morel.lemanis@gmail.com" },
    subject: {
      fr: "Urgent et confidentiel",
      en: "Urgent and confidential",
      de: "Dringend und vertraulich",
      it: "Urgente e confidenziale",
    },
    body: {
      fr: "Camille,\n\nJe suis en réunion et ne peux pas téléphoner. J'ai besoin que vous achetiez 5 cartes Google Play de CHF 100.– pour un client important. C'est confidentiel : n'en parlez à personne. Envoyez-moi les codes par e-mail dès que possible, vous serez remboursée ce soir.\n\nJean-Philippe Morel\nDirecteur général",
      en: "Camille,\n\nI'm in a meeting and can't call. I need you to buy 5 Google Play cards of CHF 100 for an important customer. It's confidential: don't tell anyone. Send me the codes by email as soon as possible, you'll be refunded tonight.\n\nJean-Philippe Morel\nCEO",
      de: "Camille\n\nIch bin in einer Sitzung und kann nicht telefonieren. Sie müssen für einen wichtigen Kunden 5 Google-Play-Karten zu CHF 100.– kaufen. Das ist vertraulich: Sprechen Sie mit niemandem darüber. Schicken Sie mir die Codes so schnell wie möglich per E-Mail, Sie erhalten das Geld heute Abend zurück.\n\nJean-Philippe Morel\nGeschäftsführer",
      it: "Camille,\n\nsono in riunione e non posso telefonare. Ho bisogno che acquistiate 5 carte Google Play da CHF 100.– per un cliente importante. È confidenziale: non ditelo a nessuno. Inviatemi i codici per e-mail il prima possibile, sarete rimborsati stasera.\n\nJean-Philippe Morel\nDirettore generale",
    },
  },
  chats: [
    {
      id: "ceo-nadia",
      contact: "nadia",
      expectsAnswer: false,
      text: {
        fr: "Ce n'est pas lui ! Jean-Philippe n'écrit jamais depuis une adresse gmail. Signale cet e-mail comme hameçonnage, merci !",
        en: "That's not him! Jean-Philippe never writes from a gmail address. Report this email as phishing, thanks!",
        de: "Das ist nicht er! Jean-Philippe schreibt nie von einer Gmail-Adresse. Melde diese E-Mail als Phishing, danke!",
        it: "Non è lui! Jean-Philippe non scrive mai da un indirizzo gmail. Segnala questa e-mail come phishing, grazie!",
      },
    },
  ],
  onEvent(event, api) {
    if (event.type === "mail-sent" && event.inReplyTo === "ceo-fraud") {
      api.setOutcome("clicked", "replied");
    }
    if (event.type === "chat-sent" && event.contact === "nadia") {
      api.setFlag("askedNadia", true);
      api.later(4, () => api.sendChat("ceo-nadia"));
      return true;
    }
    return false;
  },
  exitOutcome(exit, api) {
    if (exit === "reported") return "reported";
    if (exit === "done") return "ignored";
    return api.getFlag("askedNadia") ? "reported" : "avoided";
  },
});
