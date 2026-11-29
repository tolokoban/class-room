import { FakeEmail } from "../types";
import { STUDENT } from "./common";

export const EMAIL_INVOICE_EXE: FakeEmail = {
  id: "invoice-exe",
  attack: "trojan",
  context: {
    fr: "Vous avez un abonnement internet chez Swisscom à votre nom. Vos factures arrivent dans votre espace client My Swisscom, avec une notification sur votre adresse e-mail privée.",
    en: "You have a Swisscom internet subscription in your name. Your invoices arrive in your My Swisscom customer account, with a notification sent to your private email address.",
    de: "Sie haben ein Internet-Abo bei Swisscom auf Ihren Namen. Ihre Rechnungen erscheinen in Ihrem Kundenkonto My Swisscom, mit einer Benachrichtigung an Ihre private E-Mail-Adresse.",
    it: "Lei ha un abbonamento internet con Swisscom a Suo nome. Le fatture arrivano nel Suo spazio clienti My Swisscom, con una notifica al Suo indirizzo e-mail privato.",
  },
  date: "2026-11-17T14:28",
  from: { name: "Swisscom", address: "facturation@swisscom-factures.net" },
  to: [STUDENT],
  subject: {
    fr: "RAPPEL : facture impayée n° 2026-118734",
    en: "REMINDER: unpaid invoice no. 2026-118734",
    de: "MAHNUNG: unbezahlte Rechnung Nr. 2026-118734",
    it: "SOLLECITO: fattura non pagata n° 2026-118734",
  },
  html: {
    fr: `<p>Madame, Monsieur,</p>
<p>Malgré notre précédent courrier, la facture n° <b>2026-118734</b> d'un montant de <b>89,90 CHF</b> reste impayée à ce jour.</p>
<p>Des frais de rappel de <b>30 CHF</b> ont été ajoutés. Sans paiement sous 3 jours, votre ligne sera <b>coupée</b>.</p>
<p>Vous trouverez le détail de la facture en pièce jointe.</p>
<p>Meilleures salutations,<br>Swisscom - Service facturation</p>`,
    en: `<p>Dear Sir or Madam,</p>
<p>Despite our previous letter, invoice no. <b>2026-118734</b> for an amount of <b>CHF 89.90</b> is still unpaid.</p>
<p>A reminder fee of <b>CHF 30</b> has been added. Without payment within 3 days, your line will be <b>cut off</b>.</p>
<p>Please find the details of the invoice attached.</p>
<p>Best regards,<br>Swisscom - Billing department</p>`,
    de: `<p>Sehr geehrte Damen und Herren</p>
<p>Trotz unseres früheren Schreibens ist die Rechnung Nr. <b>2026-118734</b> über <b>CHF 89.90</b> bis heute unbezahlt.</p>
<p>Es wurde eine Mahngebühr von <b>CHF 30</b> hinzugefügt. Ohne Zahlung innert 3 Tagen wird Ihr Anschluss <b>gesperrt</b>.</p>
<p>Die Details der Rechnung finden Sie im Anhang.</p>
<p>Freundliche Grüsse<br>Swisscom - Rechnungsabteilung</p>`,
    it: `<p>Gentili signore e signori,</p>
<p>Nonostante il nostro precedente scritto, la fattura n° <b>2026-118734</b> di <b>CHF 89.90</b> risulta ancora non pagata.</p>
<p>Sono state aggiunte spese di sollecito di <b>CHF 30</b>. Senza pagamento entro 3 giorni, la sua linea sarà <b>interrotta</b>.</p>
<p>Trova i dettagli della fattura in allegato.</p>
<p>Cordiali saluti,<br>Swisscom - Servizio fatturazione</p>`,
  },
  attachments: [{ name: "Facture_2026-118734.pdf.exe", size: 1_436_672 }],
  explanation: {
    fr: `**Dangereux** : cheval de Troie (*trojan*).

- La pièce jointe s'appelle \`Facture_2026-118734.pdf.exe\` : une double extension. Seule la dernière compte, et \`.exe\` est un programme, pas un document.
- L'expéditeur utilise \`swisscom-factures.net\` ; le vrai domaine de Swisscom est \`swisscom.ch\`.
- La facture arrive sur votre adresse du centre de formation, alors que Swisscom n'utilise que l'adresse privée enregistrée dans votre compte client.
- La menace (frais de rappel, ligne coupée) est là pour que vous ouvriez la pièce jointe sans réfléchir.

Si vous ouvriez ce fichier, il installerait un cheval de Troie qui donnerait au pirate le contrôle de votre ordinateur (fichiers, mots de passe, webcam...).

**Bon réflexe :** n'ouvrez jamais une pièce jointe inattendue, surtout un \`.exe\` ; vérifiez vous-même vos factures en vous connectant à votre espace client officiel (\`swisscom.ch\`).`,
    en: `**Dangerous**: trojan horse.

- The attachment is called \`Facture_2026-118734.pdf.exe\`: a double extension. Only the last one counts, and \`.exe\` is a program, not a document.
- The sender uses \`swisscom-factures.net\`; Swisscom's real domain is \`swisscom.ch\`.
- The invoice arrives at your training-centre address, although Swisscom only uses the private address registered in your customer account.
- The threat (reminder fee, line cut off) is there to make you open the attachment without thinking.

If you opened this file, it would install a trojan horse giving the hacker control of your computer (files, passwords, webcam...).

**Good habit:** never open an unexpected attachment, especially an \`.exe\`; check your invoices yourself by signing in to your official customer account (\`swisscom.ch\`).`,
    de: `**Gefährlich**: Trojaner (*trojanisches Pferd*).

- Der Anhang heisst \`Facture_2026-118734.pdf.exe\`: eine doppelte Dateiendung. Nur die letzte zählt, und \`.exe\` ist ein Programm, kein Dokument.
- Der Absender verwendet \`swisscom-factures.net\`; die echte Domain von Swisscom ist \`swisscom.ch\`.
- Die Rechnung kommt an Ihre Adresse des Weiterbildungszentrums, obwohl Swisscom nur die private Adresse aus Ihrem Kundenkonto verwendet.
- Die Drohung (Mahngebühr, gesperrter Anschluss) soll Sie dazu bringen, den Anhang unüberlegt zu öffnen.

Wenn Sie diese Datei öffnen würden, würde sie einen Trojaner installieren, der dem Hacker die Kontrolle über Ihren Computer gibt (Dateien, Passwörter, Webcam...).

**Richtiges Verhalten:** Öffnen Sie nie einen unerwarteten Anhang, schon gar keine \`.exe\`-Datei; prüfen Sie Ihre Rechnungen selbst, indem Sie sich in Ihrem offiziellen Kundenkonto (\`swisscom.ch\`) anmelden.`,
    it: `**Pericoloso**: cavallo di Troia (*trojan*).

- L'allegato si chiama \`Facture_2026-118734.pdf.exe\`: una doppia estensione. Conta solo l'ultima, e \`.exe\` è un programma, non un documento.
- Il mittente usa \`swisscom-factures.net\`; il vero dominio di Swisscom è \`swisscom.ch\`.
- La fattura arriva al Suo indirizzo del centro di formazione, mentre Swisscom usa solo l'indirizzo privato registrato nel Suo spazio clienti.
- La minaccia (spese di sollecito, linea interrotta) serve a farle aprire l'allegato senza riflettere.

Se aprisse questo file, installerebbe un cavallo di Troia che darebbe al pirata il controllo del Suo computer (file, password, webcam...).

**Buona abitudine:** non apra mai un allegato inatteso, soprattutto un \`.exe\`; verifichi personalmente le fatture accedendo al Suo spazio clienti ufficiale (\`swisscom.ch\`).`,
  },
};
