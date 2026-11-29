import { FakeEmail } from "../types";
import { STUDENT } from "./common";

const BUTTON_STYLE =
  "display:inline-block;background:#ffcc00;color:#003a70;padding:.6em 1.4em;border-radius:4px;font-weight:bold;text-decoration:none";
const PAY_URL = "https://colissimo-fr.suivi-paiement.top/pay?id=FR7746291038";

export const EMAIL_PARCEL_COLISSIMO: FakeEmail = {
  id: "parcel-colissimo",
  attack: "phishing",
  context: {
    fr: "Vous avez commandé un pull sur un site de vente en ligne français la semaine dernière et vous attendez le colis avec impatience.",
    en: "Last week you ordered a sweater from a French online shop and you are eagerly waiting for the parcel.",
    de: "Sie haben letzte Woche bei einem französischen Onlineshop einen Pullover bestellt und warten ungeduldig auf das Paket.",
    it: "La settimana scorsa ha ordinato un maglione su un negozio online francese e aspetta il pacco con impazienza.",
  },
  date: "2026-11-19T07:56",
  from: { name: "Colissimo", address: "suivi@colissimo-livraison-fr.com" },
  to: [STUDENT],
  subject: {
    fr: "Votre colis est en attente - action requise",
    en: "Your parcel is on hold - action required",
    de: "Ihr Paket wird zurückgehalten - Handlung erforderlich",
    it: "Il suo pacco è in attesa - azione richiesta",
  },
  html: {
    fr: `<div style="background:#003a70;color:#fff;padding:.5em 1em;font-size:1.4em;font-weight:bold">Colissimo</div>
<p>Cher client,</p>
<p>Votre colis n° <b>6A19283746501</b> est actuellement en attente dans notre centre de tri.
Des frais d'expédition de <b>1,99 €</b> n'ont pas été réglés.</p>
<p>Pour recevoir votre colis, veuillez régler ces frais dans un délai de <b>48 heures</b>.
Passé ce délai, le colis sera retourné à l'expéditeur.</p>
<p style="text-align:center"><a href="${PAY_URL}" style="${BUTTON_STYLE}">Payer 1,99 €</a></p>
<p>Nous vous remercions de votre confiance.<br>Le service client Colissimo</p>`,
    en: `<div style="background:#003a70;color:#fff;padding:.5em 1em;font-size:1.4em;font-weight:bold">Colissimo</div>
<p>Dear customer,</p>
<p>Your parcel no. <b>6A19283746501</b> is currently on hold in our sorting centre.
Shipping fees of <b>€1.99</b> have not been paid.</p>
<p>To receive your parcel, please pay these fees within <b>48 hours</b>.
After this delay, the parcel will be returned to the sender.</p>
<p style="text-align:center"><a href="${PAY_URL}" style="${BUTTON_STYLE}">Pay €1.99</a></p>
<p>Thank you for your trust.<br>Colissimo customer service</p>`,
    de: `<div style="background:#003a70;color:#fff;padding:.5em 1em;font-size:1.4em;font-weight:bold">Colissimo</div>
<p>Sehr geehrter Kunde,</p>
<p>Ihr Paket Nr. <b>6A19283746501</b> wird derzeit in unserem Verteilzentrum zurückgehalten.
Versandkosten von <b>1,99 €</b> wurden nicht bezahlt.</p>
<p>Um Ihr Paket zu erhalten, bezahlen Sie bitte diese Kosten innerhalb von <b>48 Stunden</b>.
Nach dieser Frist wird das Paket an den Absender zurückgeschickt.</p>
<p style="text-align:center"><a href="${PAY_URL}" style="${BUTTON_STYLE}">1,99 € bezahlen</a></p>
<p>Wir danken Ihnen für Ihr Vertrauen.<br>Der Colissimo-Kundendienst</p>`,
    it: `<div style="background:#003a70;color:#fff;padding:.5em 1em;font-size:1.4em;font-weight:bold">Colissimo</div>
<p>Gentile cliente,</p>
<p>Il suo pacco n° <b>6A19283746501</b> è attualmente in attesa nel nostro centro di smistamento.
Delle spese di spedizione di <b>1,99 €</b> non sono state pagate.</p>
<p>Per ricevere il pacco, la preghiamo di pagare queste spese entro <b>48 ore</b>.
Trascorso questo termine, il pacco sarà rispedito al mittente.</p>
<p style="text-align:center"><a href="${PAY_URL}" style="${BUTTON_STYLE}">Paga 1,99 €</a></p>
<p>La ringraziamo per la fiducia.<br>Il servizio clienti Colissimo</p>`,
  },
  explanation: {
    fr: `**Dangereux** : hameçonnage (*phishing*).

- L'adresse de l'expéditeur est \`colissimo-livraison-fr.com\` et le bouton mène à \`suivi-paiement.top\` : des imitations. Les vrais sites sont \`laposte.fr\` et \`colissimo.fr\`.
- La salutation est générale (« Cher client ») : l'expéditeur ne connaît même pas votre nom.
- Le montant est minuscule (1,99 €) pour que vous payiez sans réfléchir.
- L'urgence (« 48 heures ») et la menace (colis renvoyé) vous poussent à agir vite.
- Le fait que vous attendiez vraiment un colis est une coïncidence : ces messages sont envoyés à des milliers de personnes, et beaucoup attendent un colis.

Si vous payiez, les escrocs récupéreraient les données de votre carte bancaire et pourraient faire des achats bien plus gros.

**Bon réflexe :** ne cliquez pas ; vérifiez vous-même le suivi de votre colis sur le site officiel du transporteur ou du magasin, avec le numéro de suivi de votre commande.`,
    en: `**Dangerous**: phishing.

- The sender's address is \`colissimo-livraison-fr.com\` and the button goes to \`suivi-paiement.top\`: these are imitations. The real sites are \`laposte.fr\` and \`colissimo.fr\`.
- The greeting is generic ("Dear customer"): the sender does not even know your name.
- The amount is tiny (€1.99) so that you pay without thinking.
- The urgency ("48 hours") and the threat (parcel sent back) push you to act fast.
- The fact that you really are waiting for a parcel is a coincidence: these messages are sent to thousands of people, and many of them are waiting for a parcel.

If you paid, the scammers would get your card details and could make much bigger purchases.

**Good habit:** don't click; check the tracking of your parcel yourself on the carrier's or the shop's official website, with the tracking number of your order.`,
    de: `**Gefährlich**: Phishing.

- Die Absenderadresse ist \`colissimo-livraison-fr.com\` und der Button führt zu \`suivi-paiement.top\`: Das sind Nachahmungen. Die echten Websites sind \`laposte.fr\` und \`colissimo.fr\`.
- Die Anrede ist allgemein («Sehr geehrter Kunde»): Der Absender kennt nicht einmal Ihren Namen.
- Der Betrag ist winzig (1,99 €), damit Sie bezahlen, ohne nachzudenken.
- Die Dringlichkeit («48 Stunden») und die Drohung (Paket wird zurückgeschickt) sollen Sie zu schnellem Handeln drängen.
- Dass Sie wirklich ein Paket erwarten, ist Zufall: Solche Nachrichten gehen an Tausende von Leuten, und viele davon warten auf ein Paket.

Wenn Sie bezahlen würden, bekämen die Betrüger Ihre Kartendaten und könnten damit viel grössere Einkäufe machen.

**Richtiges Verhalten:** Klicken Sie nicht; prüfen Sie die Sendungsverfolgung selbst auf der offiziellen Website des Paketdienstes oder des Shops, mit der Sendungsnummer Ihrer Bestellung.`,
    it: `**Pericoloso**: phishing.

- L'indirizzo del mittente è \`colissimo-livraison-fr.com\` e il pulsante porta a \`suivi-paiement.top\`: sono imitazioni. I siti veri sono \`laposte.fr\` e \`colissimo.fr\`.
- Il saluto è generico («Gentile cliente»): il mittente non conosce nemmeno il Suo nome.
- L'importo è minuscolo (1,99 €) perché Lei paghi senza pensarci.
- L'urgenza («48 ore») e la minaccia (pacco rispedito) La spingono ad agire in fretta.
- Il fatto che Lei stia davvero aspettando un pacco è una coincidenza: questi messaggi sono inviati a migliaia di persone, e molte di loro aspettano un pacco.

Se pagasse, i truffatori otterrebbero i dati della Sua carta e potrebbero fare acquisti molto più grandi.

**Buona abitudine:** non clicchi; verifichi personalmente la spedizione sul sito ufficiale del corriere o del negozio, con il numero di tracciamento del Suo ordine.`,
  },
};
