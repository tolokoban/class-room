import { FakeEmail } from "../types";
import { STUDENT } from "./common";

const HEADER = "background:#ffc700;color:#000;padding:.5em 1em;margin:0;font-size:120%";
const TABLE = "border-collapse:collapse;width:100%;margin:1em 0";
const CELL = "border:1px solid #ccc;padding:.3em .6em";
const PHONE = "+41 22 518 43 77";

/**
 * Build the invoice table from its translated labels.
 * `item` is the product line (the product name is the same in every language).
 */
function invoice(
  item: string,
  order: string,
  product: string,
  qty: string,
  price: string,
  total: string,
): string {
  return `<table style="${TABLE}">
<tr><td style="${CELL}"><b>${order}</b></td><td style="${CELL}" colspan="2">NL-8842-61937-CH</td></tr>
<tr><td style="${CELL}"><b>${product}</b></td><td style="${CELL}"><b>${qty}</b></td><td style="${CELL}"><b>${price}</b></td></tr>
<tr><td style="${CELL}">${item}</td><td style="${CELL}">1</td><td style="${CELL}">399.99 CHF</td></tr>
<tr><td style="${CELL}" colspan="2"><b>${total}</b></td><td style="${CELL}"><b>399.99 CHF</b></td></tr>
</table>`;
}

export const EMAIL_NORTON_SUPPORT: FakeEmail = {
  id: "norton-support",
  attack: "tech-support-scam",
  context: {
    fr: "Vous n'utilisez pas l'antivirus Norton.",
    en: "You do not use the Norton antivirus.",
    de: "Sie benutzen das Antivirenprogramm Norton nicht.",
    it: "Lei non usa l'antivirus Norton.",
  },
  date: "2026-11-27T06:49",
  from: { name: "Norton LifeLock", address: "billing@norton-renouvellement.com" },
  to: [STUDENT],
  subject: {
    fr: "Confirmation de renouvellement : 399.99 CHF débités",
    en: "Renewal confirmation: 399.99 CHF charged",
    de: "Bestätigung der Verlängerung: 399.99 CHF abgebucht",
    it: "Conferma di rinnovo: 399.99 CHF addebitati",
  },
  html: {
    fr: `<h2 style="${HEADER}">Norton LifeLock</h2>
<p>Cher client,</p>
<p>Merci pour votre confiance ! Votre abonnement a été <b>renouvelé automatiquement</b> et le montant de <b>399.99 CHF</b> a été débité de votre compte.</p>
${invoice("Norton 360 Deluxe – 5 appareils – 3 ans", "N° de commande", "Produit", "Qté", "Prix", "Total débité")}
<p style="background:#fff3cd;padding:.5em"><b>Si vous n'avez pas effectué cet achat</b>, appelez immédiatement notre service clients au <b>${PHONE}</b> (24h/24, 7j/7) pour annuler et être remboursé.</p>
<p>Cordialement,<br>Service facturation Norton</p>`,
    en: `<h2 style="${HEADER}">Norton LifeLock</h2>
<p>Dear customer,</p>
<p>Thank you for your trust! Your subscription has been <b>automatically renewed</b> and the amount of <b>399.99 CHF</b> has been charged to your account.</p>
${invoice("Norton 360 Deluxe – 5 devices – 3 years", "Order number", "Product", "Qty", "Price", "Total charged")}
<p style="background:#fff3cd;padding:.5em"><b>If you did not make this purchase</b>, call our customer service immediately at <b>${PHONE}</b> (24/7) to cancel and get a refund.</p>
<p>Best regards,<br>Norton Billing Department</p>`,
    de: `<h2 style="${HEADER}">Norton LifeLock</h2>
<p>Sehr geehrter Kunde</p>
<p>Vielen Dank für Ihr Vertrauen! Ihr Abonnement wurde <b>automatisch verlängert</b> und der Betrag von <b>399.99 CHF</b> wurde von Ihrem Konto abgebucht.</p>
${invoice("Norton 360 Deluxe – 5 Geräte – 3 Jahre", "Bestellnummer", "Produkt", "Menge", "Preis", "Total abgebucht")}
<p style="background:#fff3cd;padding:.5em"><b>Wenn Sie diesen Kauf nicht getätigt haben</b>, rufen Sie sofort unseren Kundendienst an unter <b>${PHONE}</b> (24/7), um zu stornieren und eine Rückerstattung zu erhalten.</p>
<p>Freundliche Grüsse<br>Norton Rechnungsabteilung</p>`,
    it: `<h2 style="${HEADER}">Norton LifeLock</h2>
<p>Gentile cliente,</p>
<p>Grazie per la sua fiducia! Il suo abbonamento è stato <b>rinnovato automaticamente</b> e l'importo di <b>399.99 CHF</b> è stato addebitato sul suo conto.</p>
${invoice("Norton 360 Deluxe – 5 dispositivi – 3 anni", "Numero d'ordine", "Prodotto", "Qtà", "Prezzo", "Totale addebitato")}
<p style="background:#fff3cd;padding:.5em"><b>Se non ha effettuato questo acquisto</b>, chiami immediatamente il nostro servizio clienti al <b>${PHONE}</b> (24 ore su 24, 7 giorni su 7) per annullare ed essere rimborsato.</p>
<p>Cordiali saluti,<br>Servizio fatturazione Norton</p>`,
  },
  explanation: {
    fr: `**Dangereux** : arnaque au faux support technique (*tech support scam*, *vishing*).

- L'adresse \`billing@norton-renouvellement.com\` n'est pas un domaine officiel de Norton.
- Vous n'utilisez pas Norton : aucun renouvellement ne peut vous avoir été facturé.
- Le montant choc de 399.99 CHF sert à vous faire paniquer, pour que vous appeliez sans réfléchir.
- Il n'y a aucun lien, seulement un numéro de téléphone (\`+41 22 518 43 77\`) : l'arnaque se passe au téléphone, ce qui échappe aux filtres anti-spam.

Si vous appeliez, l'escroc vous demanderait d'installer un logiciel de prise en main à distance (AnyDesk, TeamViewer) « pour vous rembourser », puis il prendrait le contrôle de votre ordinateur pour vider votre compte bancaire ou installer des logiciels malveillants.

**Bon réflexe :** n'appelez jamais un numéro trouvé dans un e-mail suspect ; vérifiez vous-même vos vrais comptes (relevé bancaire, espace client officiel).`,
    en: `**Dangerous**: tech support scam (*vishing*).

- The address \`billing@norton-renouvellement.com\` is not an official Norton domain.
- You do not use Norton: you cannot have been charged for a renewal.
- The shock amount of 399.99 CHF is meant to make you panic, so that you call without thinking.
- There is no link, only a phone number (\`+41 22 518 43 77\`): the scam happens on the phone, which escapes spam filters.

If you called, the scammer would ask you to install remote-control software (AnyDesk, TeamViewer) "to refund you", then take control of your computer to empty your bank account or install malware.

**Good habit:** never call a number found in a suspicious email; check your real accounts yourself (bank statement, official customer portal).`,
    de: `**Gefährlich**: Betrug mit falschem technischem Support (*Tech Support Scam*, *Vishing*).

- Die Adresse \`billing@norton-renouvellement.com\` ist keine offizielle Domain von Norton.
- Sie benutzen Norton nicht: Ihnen kann keine Verlängerung verrechnet worden sein.
- Der Schockbetrag von 399.99 CHF soll Sie in Panik versetzen, damit Sie anrufen, ohne nachzudenken.
- Es gibt keinen Link, nur eine Telefonnummer (\`+41 22 518 43 77\`): Der Betrug läuft am Telefon ab, so entgeht er den Spamfiltern.

Wenn Sie anrufen würden, würde der Betrüger Sie bitten, ein Fernwartungsprogramm (AnyDesk, TeamViewer) zu installieren, «um Ihnen das Geld zurückzuzahlen». Dann würde er die Kontrolle über Ihren Computer übernehmen, um Ihr Bankkonto zu leeren oder Schadsoftware zu installieren.

**Richtiges Verhalten:** Rufen Sie nie eine Nummer aus einer verdächtigen E-Mail an; prüfen Sie Ihre echten Konten selbst (Kontoauszug, offizielles Kundenportal).`,
    it: `**Pericoloso**: truffa del falso supporto tecnico (*tech support scam*, *vishing*).

- L'indirizzo \`billing@norton-renouvellement.com\` non è un dominio ufficiale di Norton.
- Lei non usa Norton: non può aver ricevuto un addebito per un rinnovo.
- L'importo shock di 399.99 CHF serve a farLe prendere dal panico, perché chiami senza riflettere.
- Non c'è nessun link, solo un numero di telefono (\`+41 22 518 43 77\`): la truffa avviene al telefono, così sfugge ai filtri antispam.

Se chiamasse, il truffatore Le chiederebbe di installare un programma di controllo remoto (AnyDesk, TeamViewer) «per rimborsarLa», poi prenderebbe il controllo del Suo computer per svuotare il Suo conto bancario o installare programmi malevoli.

**Buona abitudine:** non chiami mai un numero trovato in un'e-mail sospetta; verifichi direttamente i Suoi veri conti (estratto conto, portale clienti ufficiale).`,
  },
};
