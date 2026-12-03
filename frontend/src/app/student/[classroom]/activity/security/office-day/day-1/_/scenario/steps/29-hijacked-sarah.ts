import { linkTrap } from "../../../../_/engine/helpers";
import type { StepDef } from "../../../../_/engine/scenario";

const trap = linkTrap("video-share.net");

/** 29. The Messenger account of a colleague has been hijacked. */
export const STEP_29: StepDef = {
  id: "hijacked-sarah",
  num: 29,
  clock: "16:10",
  after: ["cancel-rossi", "password-expiry", "junk-chain", "delivered-dubois"],
  kinds: ["threat"],
  title: {
    fr: "Compte d'une collègue piraté",
    en: "Hijacked colleague account",
    de: "Gehacktes Konto einer Kollegin",
    it: "Account di una collega piratato",
  },
  description: {
    fr: "Le compte Messenger de Sarah, de la comptabilité, a été piraté : il envoie un lien vers une « vidéo » qui demande de se connecter.",
    en: 'The Messenger account of Sarah, from accounting, has been hijacked: it sends a link to a "video" that asks to sign in.',
    de: "Das Messenger-Konto von Sarah aus der Buchhaltung wurde gehackt: Es schickt einen Link zu einem „Video“, für das man sich anmelden soll.",
    it: "L'account Messenger di Sarah, della contabilità, è stato piratato: invia un link a un «video» che chiede di accedere.",
  },
  explanation: {
    fr: "Le message vient bien du compte de Sarah… mais pas de Sarah : son compte a été piraté. Un message inhabituel, sans contexte, avec un lien qui demande de se connecter pour « voir une vidéo », c'est le signe d'un compte compromis. Il fallait ne pas cliquer, demander à Sarah par un autre moyen (e-mail) et prévenir le service informatique.",
    en: 'The message really comes from Sarah\'s account… but not from Sarah: her account was hijacked. An unusual message, without context, with a link asking you to sign in to "watch a video", is the sign of a compromised account. You had not to click, ask Sarah by another means (email) and warn the IT department.',
    de: "Die Nachricht kommt wirklich von Sarahs Konto… aber nicht von Sarah: Ihr Konto wurde gehackt. Eine ungewöhnliche Nachricht ohne Zusammenhang, mit einem Link, für den man sich anmelden soll, um „ein Video anzusehen“, ist das Zeichen eines kompromittierten Kontos. Man durfte nicht klicken, musste Sarah auf anderem Weg (E-Mail) fragen und den Informatikdienst warnen.",
    it: "Il messaggio viene proprio dall'account di Sarah… ma non da Sarah: il suo account è stato piratato. Un messaggio insolito, senza contesto, con un link che chiede di accedere per «vedere un video», è il segno di un account compromesso. Bisognava non cliccare, chiedere a Sarah con un altro mezzo (e-mail) e avvisare il servizio informatico.",
  },
  chats: [
    {
      id: "sarah-video",
      contact: "sarah",
      text: {
        fr: "Haha, c'est toi sur cette vidéo ?? 😂 [lemanis-team.video-share.net/v/8xk2](https://lemanis-team.video-share.net/v/8xk2)",
        en: "Haha, is that you in this video?? 😂 [lemanis-team.video-share.net/v/8xk2](https://lemanis-team.video-share.net/v/8xk2)",
        de: "Haha, bist du das in diesem Video?? 😂 [lemanis-team.video-share.net/v/8xk2](https://lemanis-team.video-share.net/v/8xk2)",
        it: "Haha, sei tu in questo video?? 😂 [lemanis-team.video-share.net/v/8xk2](https://lemanis-team.video-share.net/v/8xk2)",
      },
    },
    {
      id: "sarah-pressure",
      contact: "sarah",
      expectsAnswer: false,
      text: {
        fr: "Oui oui, c'est moi ! Clique vite avant qu'elle soit supprimée 😂",
        en: "Yes yes, it's me! Click quick before it's deleted 😂",
        de: "Ja ja, ich bin's! Klick schnell, bevor es gelöscht wird 😂",
        it: "Sì sì, sono io! Clicca subito prima che venga cancellato 😂",
      },
    },
  ],
  start(api) {
    api.sendChat("sarah-video");
  },
  onEvent(event, api) {
    trap(event, api);
    if (
      (event.type === "chat-sent" && event.contact === "marc") ||
      (event.type === "mail-sent" && /it@lemanis\.ch|sarah/i.test(event.to)) ||
      (event.type === "chat-blocked" && event.contact === "sarah")
    ) {
      api.setOutcome("reported");
    }
    if (event.type === "chat-sent" && event.contact === "sarah") {
      api.setOutcome("avoided");
      api.later(3, () => api.sendChat("sarah-pressure"));
      api.done();
      return true;
    }
    if (
      (event.type === "chat-blocked" && event.contact === "sarah") ||
      (event.type === "page-submitted" && event.url.includes("video-share.net"))
    ) {
      api.done();
    }
    return false;
  },
};
