import { FakeEmail } from "../types";
import { STUDENT } from "./common";

const VISIBLE_URL = "https://www.postfinance.ch/fr/login";
const REAL_URL = "https://www.postfinance.ch.secure-auth-login.ru/fr/login";
const HEADER = `<div style="background:#ffcc00;color:#000;padding:.5em 1em;font-size:1.3em;font-weight:bold">PostFinance</div>`;

export const EMAIL_POSTFINANCE_LINK: FakeEmail = {
  id: "postfinance-link",
  attack: "phishing",
  context: {
    fr: "Vous avez un compte privé chez PostFinance, sur lequel votre salaire est versé.",
    en: "You have a private account at PostFinance, into which your salary is paid.",
    de: "Sie haben ein Privatkonto bei PostFinance, auf das Ihr Lohn überwiesen wird.",
    it: "Lei ha un conto privato presso PostFinance, sul quale Le viene versato lo stipendio.",
  },
  date: "2026-11-25T19:34",
  from: {
    name: "PostFinance",
    address: "notification@postfinance.info-securite.com",
  },
  to: [STUDENT],
  subject: {
    fr: "Votre compte sera bloqué dans 24 heures",
    en: "Your account will be blocked in 24 hours",
    de: "Ihr Konto wird in 24 Stunden gesperrt",
    it: "Il suo conto sarà bloccato tra 24 ore",
  },
  html: {
    fr: `${HEADER}
<p>Chère cliente, cher client,</p>
<p>Suite à une activité inhabituelle, nous devons vérifier votre identité.
Sans confirmation de votre part, l'accès à votre compte sera <b>bloqué dans 24 heures</b>.</p>
<p>Veuillez vous connecter à votre e-finance pour confirmer vos informations :</p>
<p><a href="${REAL_URL}">${VISIBLE_URL}</a></p>
<p>Nous vous remercions de votre compréhension.<br>Votre équipe PostFinance</p>`,
    en: `${HEADER}
<p>Dear customer,</p>
<p>Following unusual activity, we need to verify your identity.
Without confirmation from you, access to your account will be <b>blocked in 24 hours</b>.</p>
<p>Please log in to your e-finance to confirm your information:</p>
<p><a href="${REAL_URL}">${VISIBLE_URL}</a></p>
<p>Thank you for your understanding.<br>Your PostFinance team</p>`,
    de: `${HEADER}
<p>Liebe Kundin, lieber Kunde</p>
<p>Aufgrund ungewöhnlicher Aktivitäten müssen wir Ihre Identität überprüfen.
Ohne Ihre Bestätigung wird der Zugang zu Ihrem Konto <b>in 24 Stunden gesperrt</b>.</p>
<p>Bitte melden Sie sich in Ihrem E-Finance an, um Ihre Angaben zu bestätigen:</p>
<p><a href="${REAL_URL}">${VISIBLE_URL}</a></p>
<p>Wir danken Ihnen für Ihr Verständnis.<br>Ihr PostFinance-Team</p>`,
    it: `${HEADER}
<p>Gentile cliente,</p>
<p>A seguito di un'attività insolita, dobbiamo verificare la sua identità.
Senza una sua conferma, l'accesso al conto sarà <b>bloccato tra 24 ore</b>.</p>
<p>La preghiamo di accedere al suo e-finance per confermare i suoi dati:</p>
<p><a href="${REAL_URL}">${VISIBLE_URL}</a></p>
<p>La ringraziamo per la comprensione.<br>Il suo team PostFinance</p>`,
  },
  explanation: {
    fr: `**Dangereux** : hameçonnage (*phishing*).

- Le texte du lien affiche \`https://www.postfinance.ch/fr/login\`, mais en le survolant on voit la vraie cible : \`https://www.postfinance.ch.secure-auth-login.ru/fr/login\`. Le texte visible ne prouve rien.
- Astuce du sous-domaine : le vrai domaine est la partie juste avant le premier « / », ici \`secure-auth-login.ru\` (un site russe). « postfinance.ch » n'est qu'un déguisement placé devant.
- L'expéditeur \`postfinance.info-securite.com\` n'est pas \`postfinance.ch\`.
- L'urgence (« 24 heures ») et la menace (compte bloqué) vous poussent à agir sans réfléchir.

Si vous vous connectiez, les escrocs récupéreraient vos identifiants bancaires et pourraient vider votre compte.

**Bon réflexe :** une banque ne demande jamais de se connecter via un lien dans un mail ; ouvrez vous-même l'application ou tapez l'adresse de votre banque, et en cas de doute, appelez-la.`,
    en: `**Dangerous**: phishing.

- The link text shows \`https://www.postfinance.ch/fr/login\`, but hovering it reveals the real target: \`https://www.postfinance.ch.secure-auth-login.ru/fr/login\`. The visible text proves nothing.
- Subdomain trick: the real domain is the part just before the first "/", here \`secure-auth-login.ru\` (a Russian site). "postfinance.ch" is just a disguise placed in front of it.
- The sender \`postfinance.info-securite.com\` is not \`postfinance.ch\`.
- The urgency ("24 hours") and the threat (blocked account) push you to act without thinking.

If you logged in, the scammers would get your banking credentials and could empty your account.

**Good habit:** a bank never asks you to log in through a link in an email; open the app yourself or type your bank's address, and if in doubt, call it.`,
    de: `**Gefährlich**: Phishing.

- Der Linktext zeigt \`https://www.postfinance.ch/fr/login\`, aber wenn Sie mit der Maus darüberfahren, sehen Sie das wahre Ziel: \`https://www.postfinance.ch.secure-auth-login.ru/fr/login\`. Der sichtbare Text beweist nichts.
- Subdomain-Trick: Die echte Domain ist der Teil direkt vor dem ersten «/», hier \`secure-auth-login.ru\` (eine russische Website). «postfinance.ch» ist nur eine Tarnung davor.
- Der Absender \`postfinance.info-securite.com\` ist nicht \`postfinance.ch\`.
- Die Dringlichkeit («24 Stunden») und die Drohung (gesperrtes Konto) sollen Sie zu unüberlegtem Handeln drängen.

Wenn Sie sich anmelden würden, bekämen die Betrüger Ihre Bankzugangsdaten und könnten Ihr Konto leerräumen.

**Richtiges Verhalten:** Eine Bank verlangt nie, dass Sie sich über einen Link in einer Mail anmelden; öffnen Sie selbst die App oder tippen Sie die Adresse Ihrer Bank ein, und rufen Sie sie im Zweifel an.`,
    it: `**Pericoloso**: phishing.

- Il testo del link mostra \`https://www.postfinance.ch/fr/login\`, ma passandoci sopra con il mouse si vede la vera destinazione: \`https://www.postfinance.ch.secure-auth-login.ru/fr/login\`. Il testo visibile non prova nulla.
- Trucco del sottodominio: il vero dominio è la parte subito prima del primo «/», qui \`secure-auth-login.ru\` (un sito russo). «postfinance.ch» è solo un travestimento messo davanti.
- Il mittente \`postfinance.info-securite.com\` non è \`postfinance.ch\`.
- L'urgenza («24 ore») e la minaccia (conto bloccato) La spingono ad agire senza riflettere.

Se si collegasse, i truffatori otterrebbero le Sue credenziali bancarie e potrebbero svuotare il Suo conto.

**Buona abitudine:** una banca non chiede mai di accedere tramite un link in una e-mail; apra personalmente l'app o digiti l'indirizzo della Sua banca, e in caso di dubbio la chiami.`,
  },
};
