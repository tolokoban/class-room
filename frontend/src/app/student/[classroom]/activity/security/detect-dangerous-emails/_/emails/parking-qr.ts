import { FakeEmail } from "../types";
import { STUDENT, fakeQrCodeSvg } from "./common";

const HEADER = "background:#000091;color:#fff;padding:.5em 1em;margin:0;font-size:120%";
const QR = `<div style="text-align:center;margin:1em 0">${fakeQrCodeSvg(4127)}</div>`;

export const EMAIL_PARKING_QR: FakeEmail = {
  id: "parking-qr",
  attack: "quishing",
  context: {
    fr: "Le week-end dernier, vous avez pris votre propre voiture pour vous rendre à Annecy (France).",
    en: "Last weekend, you drove your own car to Annecy (France).",
    de: "Letztes Wochenende sind Sie mit Ihrem eigenen Auto nach Annecy (Frankreich) gefahren.",
    it: "Lo scorso fine settimana Lei ha guidato la Sua auto fino ad Annecy (Francia).",
  },
  date: "2026-11-24T10:05",
  from: {
    name: "ANTAI - Service des amendes",
    address: "avis@antai-paiement.fr",
  },
  to: [STUDENT],
  subject: {
    fr: "Avis de contravention impayée n° 2026-74-118392",
    en: "Notice of unpaid fine no. 2026-74-118392",
    de: "Mitteilung über unbezahlte Busse Nr. 2026-74-118392",
    it: "Avviso di multa non pagata n. 2026-74-118392",
  },
  html: {
    fr: `<h2 style="${HEADER}">ANTAI – Agence Nationale de Traitement Automatisé des Infractions</h2>
<p>Madame, Monsieur,</p>
<p>Sauf erreur de notre part, l'avis de contravention suivant reste <b>impayé</b> :</p>
<table style="border-collapse:collapse">
<tr><td>Infraction :</td><td>Stationnement payant non réglé</td></tr>
<tr><td>Lieu :</td><td>Annecy (74000)</td></tr>
<tr><td>Montant :</td><td><b>35,00 €</b></td></tr>
</table>
<p style="color:#c00"><b>Sans paiement sous 3 jours, l'amende sera majorée à 375,00 € et transmise au Trésor public.</b></p>
<p>Pour régler votre amende en toute sécurité, <b>scannez le QR code ci-dessous avec votre téléphone</b> :</p>
${QR}
<p>Cordialement,<br>Le service des amendes</p>`,
    en: `<h2 style="${HEADER}">ANTAI – Agence Nationale de Traitement Automatisé des Infractions</h2>
<p>Dear Sir or Madam,</p>
<p>Unless we are mistaken, the following fine notice remains <b>unpaid</b>:</p>
<table style="border-collapse:collapse">
<tr><td>Offence:</td><td>Unpaid parking</td></tr>
<tr><td>Place:</td><td>Annecy (74000)</td></tr>
<tr><td>Amount:</td><td><b>€35.00</b></td></tr>
</table>
<p style="color:#c00"><b>Without payment within 3 days, the fine will be increased to €375.00 and sent to the Public Treasury.</b></p>
<p>To pay your fine securely, <b>scan the QR code below with your phone</b>:</p>
${QR}
<p>Best regards,<br>The fines department</p>`,
    de: `<h2 style="${HEADER}">ANTAI – Agence Nationale de Traitement Automatisé des Infractions</h2>
<p>Sehr geehrte Damen und Herren</p>
<p>Sofern wir uns nicht irren, ist die folgende Busse noch <b>unbezahlt</b>:</p>
<table style="border-collapse:collapse">
<tr><td>Verstoss:</td><td>Parkgebühr nicht bezahlt</td></tr>
<tr><td>Ort:</td><td>Annecy (74000)</td></tr>
<tr><td>Betrag:</td><td><b>35,00 €</b></td></tr>
</table>
<p style="color:#c00"><b>Ohne Zahlung innert 3 Tagen wird die Busse auf 375,00 € erhöht und an die Staatskasse weitergeleitet.</b></p>
<p>Um Ihre Busse sicher zu bezahlen, <b>scannen Sie den QR-Code unten mit Ihrem Handy</b>:</p>
${QR}
<p>Freundliche Grüsse<br>Die Bussenabteilung</p>`,
    it: `<h2 style="${HEADER}">ANTAI – Agence Nationale de Traitement Automatisé des Infractions</h2>
<p>Gentile Signora, Egregio Signore,</p>
<p>Salvo errore da parte nostra, il seguente avviso di multa risulta <b>non pagato</b>:</p>
<table style="border-collapse:collapse">
<tr><td>Infrazione:</td><td>Parcheggio a pagamento non saldato</td></tr>
<tr><td>Luogo:</td><td>Annecy (74000)</td></tr>
<tr><td>Importo:</td><td><b>35,00 €</b></td></tr>
</table>
<p style="color:#c00"><b>Senza pagamento entro 3 giorni, la multa sarà maggiorata a 375,00 € e trasmessa al Tesoro pubblico.</b></p>
<p>Per pagare la multa in tutta sicurezza, <b>scansiona il codice QR qui sotto con il tuo telefono</b>:</p>
${QR}
<p>Cordiali saluti,<br>Il servizio multe</p>`,
  },
  explanation: {
    fr: `**Dangereux** : hameçonnage par QR code (*quishing*).

- L'adresse \`avis@antai-paiement.fr\` n'est pas celle de l'administration française : ses sites se terminent par \`.gouv.fr\` (le vrai site est \`antai.gouv.fr\`).
- Il n'y a aucun lien, seulement un QR code : impossible de survoler l'adresse pour la vérifier, et votre téléphone est souvent moins protégé que votre ordinateur. C'est le but du *quishing*.
- Une vraie amende est envoyée par la poste à l'adresse du titulaire du permis de circulation (carte grise) de la voiture, pas à votre adresse e-mail du centre de formation.
- La menace est disproportionnée : passer de 35 € à 375 € en 3 jours, pour vous faire payer sans réfléchir.

Si vous scanniez le QR code, il vous emmènerait sur un faux site de paiement qui volerait les données de votre carte bancaire.

**Bon réflexe :** ne scannez jamais un QR code reçu par e-mail pour payer ; en cas de doute, allez vous-même sur le site officiel (\`antai.gouv.fr\`) en tapant son adresse.`,
    en: `**Dangerous**: QR-code phishing (*quishing*).

- The address \`avis@antai-paiement.fr\` is not the French administration's: its websites end with \`.gouv.fr\` (the real site is \`antai.gouv.fr\`).
- There is no link, only a QR code: you cannot hover the address to check it, and your phone is often less protected than your computer. That is the point of *quishing*.
- A real fine is sent by post to the address of the car's registration holder, not to your training-centre email address.
- The threat is disproportionate: going from €35 to €375 in 3 days, to make you pay without thinking.

If you scanned the QR code, it would take you to a fake payment site that would steal your bank card details.

**Good habit:** never scan a QR code received by email to pay; if in doubt, go to the official site yourself (\`antai.gouv.fr\`) by typing its address.`,
    de: `**Gefährlich**: Phishing mit QR-Code (*Quishing*).

- Die Adresse \`avis@antai-paiement.fr\` gehört nicht der französischen Verwaltung: Deren Websites enden auf \`.gouv.fr\` (die echte Seite ist \`antai.gouv.fr\`).
- Es gibt keinen Link, nur einen QR-Code: Sie können nicht mit der Maus über die Adresse fahren, um sie zu prüfen, und Ihr Handy ist oft weniger geschützt als Ihr Computer. Genau das ist der Trick beim *Quishing*.
- Eine echte Busse wird per Post an die Adresse des Fahrzeughalters (laut Fahrzeugausweis) geschickt, nicht an Ihre E-Mail-Adresse des Weiterbildungszentrums.
- Die Drohung ist übertrieben: von 35 € auf 375 € in 3 Tagen, damit Sie zahlen, ohne nachzudenken.

Wenn Sie den QR-Code scannen würden, kämen Sie auf eine gefälschte Zahlungsseite, die Ihre Kreditkartendaten stehlen würde.

**Richtiges Verhalten:** Scannen Sie nie einen QR-Code aus einer E-Mail, um etwas zu bezahlen; gehen Sie im Zweifel selbst auf die offizielle Seite (\`antai.gouv.fr\`), indem Sie die Adresse eintippen.`,
    it: `**Pericoloso**: phishing con codice QR (*quishing*).

- L'indirizzo \`avis@antai-paiement.fr\` non è quello dell'amministrazione francese: i suoi siti finiscono con \`.gouv.fr\` (il vero sito è \`antai.gouv.fr\`).
- Non c'è nessun link, solo un codice QR: non può passare con il mouse sull'indirizzo per verificarlo, e il telefono è spesso meno protetto del computer. È proprio lo scopo del *quishing*.
- Una vera multa viene inviata per posta all'indirizzo del detentore del veicolo (quello della licenza di circolazione), non al Suo indirizzo e-mail del centro di formazione.
- La minaccia è sproporzionata: da 35 € a 375 € in 3 giorni, per farLe pagare senza riflettere.

Se scansionasse il codice QR, La porterebbe su un falso sito di pagamento che ruberebbe i dati della Sua carta bancaria.

**Buona abitudine:** non scansioni mai un codice QR ricevuto per e-mail per pagare; nel dubbio, vada direttamente sul sito ufficiale (\`antai.gouv.fr\`) digitandone l'indirizzo.`,
  },
};
