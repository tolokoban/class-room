import { FakeEmail } from "../types";
import { STUDENT } from "./common";

const VISIBLE_URL = "https://vid-share.co/watch?v=8d2K";
const REAL_URL = "https://vldeo-share.com/login?next=watch%3Fv%3D8d2K";

export const EMAIL_FRIEND_VIDEO: FakeEmail = {
  id: "friend-video",
  attack: "account-takeover",
  context: {
    fr: "Noah suit le même cours de formation continue que vous. D'habitude, vous discutez sur WhatsApp, rarement par mail.",
    en: "Noah is a classmate in your continuing-education course. You usually chat on WhatsApp, rarely by email.",
    de: "Noah besucht denselben Weiterbildungskurs wie Sie. Normalerweise schreiben Sie sich auf WhatsApp, selten per Mail.",
    it: "Noah frequenta il Suo stesso corso di formazione continua. Di solito vi scrivete su WhatsApp, raramente per e-mail.",
  },
  date: "2026-11-27T22:51",
  from: { name: "Noah Keller", address: "noah.keller@eduvaud.ch" },
  to: [STUDENT],
  subject: {
    fr: "😂😂 c'est toi ??",
    en: "😂😂 is it you??",
    de: "😂😂 bist du das??",
    it: "😂😂 sei tu??",
  },
  html: {
    fr: `<p>mdr regarde cette vidéo, c'est toi non ?? 😂</p>
<p><a href="${REAL_URL}">${VISIBLE_URL}</a></p>`,
    en: `<p>lol look at this video, it's you no?? 😂</p>
<p><a href="${REAL_URL}">${VISIBLE_URL}</a></p>`,
    de: `<p>lol schau dir dieses video an, das bist doch du?? 😂</p>
<p><a href="${REAL_URL}">${VISIBLE_URL}</a></p>`,
    it: `<p>ahah guarda questo video, sei tu vero?? 😂</p>
<p><a href="${REAL_URL}">${VISIBLE_URL}</a></p>`,
  },
  explanation: {
    fr: `**Dangereux** : piratage de compte (*account takeover*).

- L'adresse \`noah.keller@eduvaud.ch\` est bien la vraie adresse de Noah : son compte a été piraté, et c'est le pirate qui écrit.
- Le canal et le ton sont inhabituels : Noah ne vous écrit presque jamais par mail, et le message est très court et vague.
- Le texte du lien affiche \`vid-share.co\`, mais en le survolant on voit la vraie cible : \`vldeo-share.com/login\` (un « l » à la place du « i »), une page qui demande de se connecter.
- Le message joue sur la curiosité et la peur du ridicule pour que vous cliquiez sans réfléchir.

Si vous vous connectiez sur cette page, le pirate volerait votre compte et enverrait le même message à tous vos contacts : c'est une réaction en chaîne.

**Bon réflexe :** demandez à Noah par un autre moyen (WhatsApp, au cours) s'il vous a vraiment envoyé ce message, et prévenez-le que son compte est sans doute piraté.`,
    en: `**Dangerous**: account takeover.

- The address \`noah.keller@eduvaud.ch\` really is Noah's address: his account was hacked, and the hacker is the one writing.
- The channel and the tone are unusual: Noah almost never emails you, and the message is very short and vague.
- The link text shows \`vid-share.co\`, but hovering it reveals the real target: \`vldeo-share.com/login\` (an "l" instead of the "i"), a page that asks you to log in.
- The message plays on curiosity and the fear of being embarrassed so that you click without thinking.

If you logged in on that page, the hacker would steal your account and send the same message to all your contacts: it is a chain reaction.

**Good habit:** ask Noah through another channel (WhatsApp, at the course) whether he really sent you this message, and warn him that his account has probably been hacked.`,
    de: `**Gefährlich**: Kontoübernahme (*Account Takeover*).

- Die Adresse \`noah.keller@eduvaud.ch\` ist wirklich die Adresse von Noah: Sein Konto wurde gehackt, und der Hacker schreibt.
- Kanal und Ton sind ungewöhnlich: Noah schreibt Ihnen fast nie per Mail, und die Nachricht ist sehr kurz und vage.
- Der Linktext zeigt \`vid-share.co\`, aber wenn Sie mit der Maus darüberfahren, sehen Sie das wahre Ziel: \`vldeo-share.com/login\` (ein «l» statt des «i»), eine Seite, die ein Login verlangt.
- Die Nachricht spielt mit Neugier und der Angst, blossgestellt zu werden, damit Sie unüberlegt klicken.

Wenn Sie sich auf dieser Seite anmelden würden, würde der Hacker Ihr Konto stehlen und dieselbe Nachricht an alle Ihre Kontakte schicken: eine Kettenreaktion.

**Richtiges Verhalten:** Fragen Sie Noah über einen anderen Weg (WhatsApp, im Kurs), ob er Ihnen diese Nachricht wirklich geschickt hat, und warnen Sie ihn, dass sein Konto wahrscheinlich gehackt wurde.`,
    it: `**Pericoloso**: furto dell'account (*account takeover*).

- L'indirizzo \`noah.keller@eduvaud.ch\` è davvero quello di Noah: il suo account è stato piratato, ed è il pirata a scrivere.
- Il canale e il tono sono insoliti: Noah non Le scrive quasi mai per e-mail, e il messaggio è molto corto e vago.
- Il testo del link mostra \`vid-share.co\`, ma passandoci sopra con il mouse si vede la vera destinazione: \`vldeo-share.com/login\` (una «l» al posto della «i»), una pagina che chiede di accedere.
- Il messaggio gioca sulla curiosità e sulla paura del ridicolo perché Lei clicchi senza riflettere.

Se si collegasse su quella pagina, il pirata Le ruberebbe l'account e invierebbe lo stesso messaggio a tutti i Suoi contatti: è una reazione a catena.

**Buona abitudine:** chieda a Noah tramite un altro canale (WhatsApp, al corso) se Le ha davvero mandato questo messaggio, e lo avvisi che il suo account è probabilmente piratato.`,
  },
};
