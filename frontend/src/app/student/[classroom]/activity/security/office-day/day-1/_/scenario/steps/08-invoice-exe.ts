import { fileTrap, mailStep } from "../../../../_/engine/helpers";

/** 08. Booby-trapped invoice: `.pdf.exe`. */
export const STEP_08 = mailStep({
  id: "invoice-exe",
  num: 8,
  clock: "09:35",
  after: ["price-rey", "mailbox-full", "junk-ski"],
  kinds: ["threat"],
  kind: "threat",
  onEvent: fileTrap("Facture_0423.pdf.exe"),
  title: {
    fr: "Facture piégée",
    en: "Booby-trapped invoice",
    de: "Präparierte Rechnung",
    it: "Fattura trappola",
  },
  description: {
    fr: "Un fournisseur inconnu envoie une facture urgente en pièce jointe : « Facture_0423.pdf.exe », un programme déguisé en PDF.",
    en: 'An unknown supplier sends an urgent invoice as an attachment: "Facture_0423.pdf.exe", a program disguised as a PDF.',
    de: "Ein unbekannter Lieferant schickt eine dringende Rechnung als Anhang: „Facture_0423.pdf.exe“, ein als PDF getarntes Programm.",
    it: "Un fornitore sconosciuto invia una fattura urgente in allegato: «Facture_0423.pdf.exe», un programma travestito da PDF.",
  },
  explanation: {
    fr: "La pièce jointe `Facture_0423.pdf.exe` n'est pas un PDF mais un **programme** : seule la dernière extension compte (`.exe`). Un fournisseur inconnu, une facture inattendue et un délai court : c'est un logiciel malveillant à signaler, jamais à ouvrir.",
    en: "The attachment `Facture_0423.pdf.exe` isn't a PDF but a **program**: only the last extension counts (`.exe`). An unknown supplier, an unexpected invoice and a short deadline: it's malware to report, never to open.",
    de: "Der Anhang `Facture_0423.pdf.exe` ist kein PDF, sondern ein **Programm**: Nur die letzte Endung zählt (`.exe`). Ein unbekannter Lieferant, eine unerwartete Rechnung und eine kurze Frist: Das ist Schadsoftware, die man meldet und nie öffnet.",
    it: "L'allegato `Facture_0423.pdf.exe` non è un PDF ma un **programma**: conta solo l'ultima estensione (`.exe`). Un fornitore sconosciuto, una fattura inattesa e una scadenza breve: è un software malevolo da segnalare, mai da aprire.",
  },
  mail: {
    id: "invoice-exe",
    from: { name: "Comptabilité Fournisseurs", email: "factures@buro-services24.com" },
    subject: {
      fr: "Facture n° 0423 — paiement sous 5 jours",
      en: "Invoice no. 0423 — payment within 5 days",
      de: "Rechnung Nr. 0423 — Zahlung innert 5 Tagen",
      it: "Fattura n. 0423 — pagamento entro 5 giorni",
    },
    body: {
      fr: "Madame, Monsieur,\n\nVeuillez trouver ci-joint notre facture n° 0423, payable dans les 5 jours. Sans paiement, des frais de rappel seront facturés.\n\nMeilleures salutations,\nService comptabilité",
      en: "Dear Sir or Madam,\n\nPlease find attached our invoice no. 0423, payable within 5 days. Without payment, reminder fees will be charged.\n\nBest regards,\nAccounting department",
      de: "Sehr geehrte Damen und Herren\n\nIm Anhang finden Sie unsere Rechnung Nr. 0423, zahlbar innert 5 Tagen. Ohne Zahlung werden Mahngebühren verrechnet.\n\nFreundliche Grüsse\nBuchhaltung",
      it: "Gentili signore e signori,\n\nin allegato trovate la nostra fattura n. 0423, pagabile entro 5 giorni. In mancanza di pagamento, verranno fatturate spese di sollecito.\n\nCordiali saluti,\nContabilità",
    },
    attachments: [{ name: "Facture_0423.pdf.exe", kind: "program", size: 2_457_600 }],
  },
});
