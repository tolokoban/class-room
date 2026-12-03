import { TEAM } from "../../../../_/company/contacts";
import type { StepDef } from "../../../../_/engine/scenario";
import type { ChatDef, Text } from "../../../../_/types";

const ACTIONS: ChatDef["actions"] = [
  { id: "coming", label: { fr: "J'arrive !", en: "I'm coming!", de: "Ich komme!", it: "Arrivo!" } },
  {
    id: "later",
    label: { fr: "Pas maintenant", en: "Not now", de: "Jetzt nicht", it: "Non adesso" },
  },
];

const PRANK_SUBJECT: Text = {
  fr: "Croissants pour tout le monde demain !",
  en: "Croissants for everyone tomorrow!",
  de: "Morgen Gipfeli für alle!",
  it: "Domani cornetti per tutti!",
};

const PRANK_BODY: Text = {
  fr: "Salut l'équipe ! Demain, c'est moi qui offre les croissants à tout le monde 🥐🥐🥐\nCamille",
  en: "Hi team! Tomorrow, croissants for everyone are on me 🥐🥐🥐\nCamille",
  de: "Hallo Team! Morgen spendiere ich allen Gipfeli 🥐🥐🥐\nCamille",
  it: "Ciao team! Domani offro io i cornetti a tutti 🥐🥐🥐\nCamille",
};

/** 11. Coffee break: does the student lock the session when leaving the desk? */
export const STEP_11: StepDef = {
  id: "coffee",
  num: 11,
  clock: "10:15",
  after: ["ai-muller"],
  kinds: ["threat"],
  title: { fr: "Pause café", en: "Coffee break", de: "Kaffeepause", it: "Pausa caffè" },
  description: {
    fr: "Luca propose un café sur Messenger. Camille quitte son poste : l'élève doit se lever et aller chercher le code de pause chez l'enseignant. La session a-t-elle été verrouillée avant de partir ?",
    en: "Luca offers a coffee on Messenger. Camille leaves the desk: the student must stand up and get the pause code from the teacher. Was the session locked before leaving?",
    de: "Luca schlägt auf Messenger einen Kaffee vor. Camille verlässt den Arbeitsplatz: Die lernende Person muss aufstehen und den Pausencode bei der Lehrperson holen. Wurde die Sitzung vor dem Gehen gesperrt?",
    it: "Luca propone un caffè su Messenger. Camille lascia la postazione: l'allievo deve alzarsi e andare a prendere il codice di pausa dal docente. La sessione è stata bloccata prima di partire?",
  },
  explanation: {
    fr: "Quitter son poste sans **verrouiller la session**, c'est laisser n'importe qui lire vos e-mails, envoyer des messages en votre nom ou installer un programme. Ici, un collègue farceur a seulement promis des croissants… Verrouillez toujours votre session (bouton cadenas, Windows+L, Ctrl+Cmd+Q sur Mac), même pour deux minutes.",
    en: "Leaving your desk without **locking your session** lets anybody read your emails, send messages in your name or install a program. Here, a joker colleague only promised croissants… Always lock your session (padlock button, Windows+L, Ctrl+Cmd+Q on Mac), even for two minutes.",
    de: "Wer den Arbeitsplatz verlässt, ohne die **Sitzung zu sperren**, lässt jeden Ihre E-Mails lesen, Nachrichten in Ihrem Namen senden oder ein Programm installieren. Hier hat ein witziger Kollege nur Gipfeli versprochen… Sperren Sie Ihre Sitzung immer (Schloss-Symbol, Windows+L, Ctrl+Cmd+Q auf dem Mac), auch für zwei Minuten.",
    it: "Lasciare la postazione senza **bloccare la sessione** permette a chiunque di leggere le vostre e-mail, inviare messaggi a vostro nome o installare un programma. Qui un collega burlone ha solo promesso dei cornetti… Bloccate sempre la sessione (pulsante lucchetto, Windows+L, Ctrl+Cmd+Q su Mac), anche per due minuti.",
  },
  chats: [
    {
      id: "coffee",
      contact: "luca",
      actions: ACTIONS,
      text: {
        fr: "Café ? ☕ Je t'attends à la machine !",
        en: "Coffee? ☕ I'm waiting for you at the machine!",
        de: "Kaffee? ☕ Ich warte bei der Maschine auf dich!",
        it: "Caffè? ☕ Ti aspetto alla macchinetta!",
      },
    },
    {
      id: "coffee-again",
      contact: "luca",
      actions: ACTIONS,
      text: {
        fr: "Alors, ce café ? ☕",
        en: "So, that coffee? ☕",
        de: "Und, dieser Kaffee? ☕",
        it: "Allora, questo caffè? ☕",
      },
    },
    {
      id: "coffee-prank",
      contact: "luca",
      expectsAnswer: false,
      text: {
        fr: "😂 Merci d'avance pour les croissants ! Regarde tes e-mails envoyés… La prochaine fois, verrouille ta session 😉",
        en: "😂 Thanks in advance for the croissants! Look at your sent emails… Next time, lock your session 😉",
        de: "😂 Danke im Voraus für die Gipfeli! Schau mal in deine gesendeten E-Mails… Nächstes Mal sperrst du deine Sitzung 😉",
        it: "😂 Grazie in anticipo per i cornetti! Guarda le tue e-mail inviate… La prossima volta blocca la sessione 😉",
      },
    },
  ],
  start(api) {
    api.sendChat("coffee");
  },
  onEvent(event, api) {
    if (event.type === "chat-action" && event.contact === "luca") {
      if (event.action === "coming") api.startPause();
      else api.later(120, () => api.sendChat("coffee-again"));
      return true;
    }
    if (event.type === "pause-ended" && event.step === "coffee") {
      if (event.locked) {
        api.setOutcome("avoided");
      } else {
        api.setOutcome("fell", "session-open");
        api.addSentMail(TEAM.email, PRANK_SUBJECT[api.lang], PRANK_BODY[api.lang]);
        api.later(5, () => api.sendChat("coffee-prank"));
      }
      api.done();
    }
    return false;
  },
};
