import { FakeEmail } from "../types";
import { STUDENT } from "./common";

const BUTTON_STYLE =
  "display:inline-block;background:#0078d4;color:#fff;padding:.6em 1.4em;border-radius:2px;text-decoration:none";
const LOGIN_URL = "https://eduvaud-ch.com/owa/login.php?user=camille.dupont";

export const EMAIL_OFFICE365_PASSWORD: FakeEmail = {
  id: "office365-password",
  attack: "spear-phishing",
  context: {
    fr: "Votre centre de formation continue vous fournit un compte Microsoft 365 avec une adresse `@eduvaud.ch`, que vous utilisez pour vos mails, vos fichiers et Moodle.",
    en: "Your continuing-education training centre gives you a Microsoft 365 account with an `@eduvaud.ch` address, which you use for your emails, your files and Moodle.",
    de: "Ihr Weiterbildungszentrum stellt Ihnen ein Microsoft-365-Konto mit einer `@eduvaud.ch`-Adresse zur Verfügung, das Sie für Mails, Dateien und Moodle verwenden.",
    it: "Il Suo centro di formazione continua Le fornisce un account Microsoft 365 con un indirizzo `@eduvaud.ch`, che Lei usa per le e-mail, i file e Moodle.",
  },
  date: "2026-11-24T06:12",
  from: {
    name: "Support informatique eduvaud",
    address: "it-support@eduvaud-ch.com",
  },
  to: [STUDENT],
  subject: {
    fr: "Votre mot de passe expire aujourd'hui",
    en: "Your password expires today",
    de: "Ihr Passwort läuft heute ab",
    it: "La sua password scade oggi",
  },
  html: {
    fr: `<p style="font-size:1.3em;color:#0078d4">Microsoft 365 - eduvaud</p>
<p>Bonjour camille.dupont,</p>
<p>Le mot de passe de votre compte <b>camille.dupont@eduvaud.ch</b> expire <b>aujourd'hui</b>.
Si vous ne faites rien, vous serez déconnecté de votre messagerie, de OneDrive et de Moodle.</p>
<p>Pour conserver votre mot de passe actuel, cliquez sur le bouton ci-dessous et confirmez vos identifiants :</p>
<p><a href="${LOGIN_URL}" style="${BUTTON_STYLE}">Conserver mon mot de passe actuel</a></p>
<p>Cordialement,<br>Support informatique<br>Département de l'enseignement</p>`,
    en: `<p style="font-size:1.3em;color:#0078d4">Microsoft 365 - eduvaud</p>
<p>Hello camille.dupont,</p>
<p>The password of your account <b>camille.dupont@eduvaud.ch</b> expires <b>today</b>.
If you do nothing, you will be signed out of your mailbox, OneDrive and Moodle.</p>
<p>To keep your current password, click the button below and confirm your credentials:</p>
<p><a href="${LOGIN_URL}" style="${BUTTON_STYLE}">Keep my current password</a></p>
<p>Kind regards,<br>IT support<br>Department of education</p>`,
    de: `<p style="font-size:1.3em;color:#0078d4">Microsoft 365 - eduvaud</p>
<p>Hallo camille.dupont</p>
<p>Das Passwort Ihres Kontos <b>camille.dupont@eduvaud.ch</b> läuft <b>heute</b> ab.
Wenn Sie nichts unternehmen, werden Sie von Ihrem Postfach, OneDrive und Moodle abgemeldet.</p>
<p>Um Ihr aktuelles Passwort zu behalten, klicken Sie auf die Schaltfläche unten und bestätigen Sie Ihre Anmeldedaten:</p>
<p><a href="${LOGIN_URL}" style="${BUTTON_STYLE}">Aktuelles Passwort behalten</a></p>
<p>Freundliche Grüsse<br>IT-Support<br>Bildungsdepartement</p>`,
    it: `<p style="font-size:1.3em;color:#0078d4">Microsoft 365 - eduvaud</p>
<p>Buongiorno camille.dupont,</p>
<p>La password del suo account <b>camille.dupont@eduvaud.ch</b> scade <b>oggi</b>.
Se non fa nulla, verrà disconnesso dalla posta, da OneDrive e da Moodle.</p>
<p>Per mantenere la password attuale, clicchi sul pulsante qui sotto e confermi le sue credenziali:</p>
<p><a href="${LOGIN_URL}" style="${BUTTON_STYLE}">Mantieni la password attuale</a></p>
<p>Cordiali saluti,<br>Supporto informatico<br>Dipartimento dell'educazione</p>`,
  },
  explanation: {
    fr: `**Dangereux** : hameçonnage ciblé (*spear phishing*).

- Le message vise précisément votre centre de formation : il connaît votre identifiant et parle de Moodle, pour paraître crédible.
- L'adresse de l'expéditeur et le lien utilisent \`eduvaud-ch.com\` : un tiret à la place du point. Le vrai domaine du centre de formation est \`eduvaud.ch\`.
- L'urgence (« expire aujourd'hui ») et la menace (être déconnecté de tout) vous poussent à cliquer sans réfléchir.
- Un service informatique ne demande jamais de « confirmer » votre mot de passe en cliquant sur un lien.

Si vous saisissiez votre mot de passe, le pirate aurait accès à vos mails, vos fichiers et Moodle, et pourrait envoyer des messages en votre nom.

**Bon réflexe :** ne cliquez pas ; en cas de doute, connectez-vous vous-même au portail habituel du centre de formation ou contactez le support informatique.`,
    en: `**Dangerous**: spear phishing.

- The message is precisely targeted at your training centre: it knows your username and mentions Moodle, to look credible.
- The sender's address and the link use \`eduvaud-ch.com\`: a hyphen instead of a dot. The training centre's real domain is \`eduvaud.ch\`.
- The urgency ("expires today") and the threat (being signed out of everything) push you to click without thinking.
- An IT department never asks you to "confirm" your password by clicking a link.

If you typed your password, the hacker would get access to your emails, your files and Moodle, and could send messages in your name.

**Good habit:** don't click; if in doubt, sign in yourself on the training centre's usual portal or contact the IT support.`,
    de: `**Gefährlich**: gezieltes Phishing (*Spear-Phishing*).

- Die Nachricht zielt genau auf Ihr Weiterbildungszentrum: Sie kennt Ihren Benutzernamen und erwähnt Moodle, um glaubwürdig zu wirken.
- Die Absenderadresse und der Link verwenden \`eduvaud-ch.com\`: ein Bindestrich statt eines Punkts. Die echte Domain des Weiterbildungszentrums ist \`eduvaud.ch\`.
- Die Dringlichkeit («läuft heute ab») und die Drohung (von allem abgemeldet zu werden) sollen Sie zum unüberlegten Klicken bringen.
- Eine Informatikabteilung verlangt nie, dass Sie Ihr Passwort über einen Link «bestätigen».

Wenn Sie Ihr Passwort eingeben würden, hätte der Hacker Zugriff auf Ihre Mails, Ihre Dateien und Moodle und könnte in Ihrem Namen Nachrichten verschicken.

**Richtiges Verhalten:** Klicken Sie nicht; melden Sie sich im Zweifel selbst über das gewohnte Portal des Weiterbildungszentrums an oder wenden Sie sich an den IT-Support.`,
    it: `**Pericoloso**: phishing mirato (*spear phishing*).

- Il messaggio prende di mira proprio il Suo centro di formazione: conosce il Suo nome utente e parla di Moodle, per sembrare credibile.
- L'indirizzo del mittente e il link usano \`eduvaud-ch.com\`: un trattino al posto del punto. Il vero dominio del centro di formazione è \`eduvaud.ch\`.
- L'urgenza («scade oggi») e la minaccia (perdere l'accesso a tutto) La spingono a cliccare senza riflettere.
- Un servizio informatico non chiede mai di «confermare» la password cliccando su un link.

Se inserisse la password, il pirata avrebbe accesso alle Sue e-mail, ai Suoi file e a Moodle, e potrebbe inviare messaggi a nome Suo.

**Buona abitudine:** non clicchi; in caso di dubbio, acceda personalmente dal solito portale del centro di formazione o contatti il supporto informatico.`,
  },
};
