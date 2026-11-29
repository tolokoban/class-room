import { FakeEmail } from "../types";
import { STUDENT } from "./common";

export const EMAIL_ORDER_DIGITEC: FakeEmail = {
  id: "order-digitec",
  context: {
    fr: "Hier soir, vous avez commandé un casque sans fil sur **digitec.ch**. Ce matin, vous ouvrez votre boîte mail.",
    en: "Yesterday evening, you ordered wireless headphones on **digitec.ch**. This morning, you open your mailbox.",
    de: "Gestern Abend haben Sie auf **digitec.ch** kabellose Kopfhörer bestellt. Heute Morgen öffnen Sie Ihr Postfach.",
    it: "Ieri sera Lei ha ordinato delle cuffie senza fili su **digitec.ch**. Stamattina apre la Sua casella di posta.",
  },
  date: "2026-11-24T21:12",
  from: { name: "Digitec Galaxus", address: "noreply@digitec.ch" },
  to: [STUDENT],
  subject: {
    fr: "Confirmation de commande 63218470",
    en: "Order confirmation 63218470",
    de: "Bestellbestätigung 63218470",
    it: "Conferma d'ordine 63218470",
  },
  html: {
    fr: `<div style="font-family:Arial,sans-serif;max-width:560px">
<h2 style="color:#005598">Merci pour ta commande !</h2>
<p>Bonjour Camille,</p>
<p>Nous avons bien reçu ta commande <b>63218470</b> du 24.11.2026. Tu recevras un autre e-mail dès que le colis aura quitté notre entrepôt.</p>
<table style="border-collapse:collapse;width:100%">
<tr><td style="padding:.3em;border-bottom:1px solid #ddd">1 × Casque sans fil Bluetooth, réduction de bruit, noir</td><td style="padding:.3em;border-bottom:1px solid #ddd;text-align:right">CHF 89.–</td></tr>
<tr><td style="padding:.3em;border-bottom:1px solid #ddd">Livraison</td><td style="padding:.3em;border-bottom:1px solid #ddd;text-align:right">CHF 0.–</td></tr>
<tr><td style="padding:.3em"><b>Total (TVA incl.)</b></td><td style="padding:.3em;text-align:right"><b>CHF 89.–</b></td></tr>
</table>
<p>Mode de paiement : facture (voir pièce jointe)<br>Livraison prévue : jeudi 26.11.2026</p>
<p><a href="https://www.digitec.ch/fr/order/63218470" style="display:inline-block;background:#005598;color:#fff;padding:.5em 1em;border-radius:4px;text-decoration:none">Suivre ma commande</a></p>
<p style="font-size:small;color:#666">Des questions ? Consulte notre <a href="https://www.digitec.ch/fr/help">centre d'aide</a>.<br>Digitec Galaxus AG, Pfingstweidstrasse 60b, 8005 Zurich</p>
</div>`,
    en: `<div style="font-family:Arial,sans-serif;max-width:560px">
<h2 style="color:#005598">Thank you for your order!</h2>
<p>Hello Camille,</p>
<p>We have received your order <b>63218470</b> of 24.11.2026. You will get another email as soon as the parcel has left our warehouse.</p>
<table style="border-collapse:collapse;width:100%">
<tr><td style="padding:.3em;border-bottom:1px solid #ddd">1 × Wireless Bluetooth headphones, noise cancelling, black</td><td style="padding:.3em;border-bottom:1px solid #ddd;text-align:right">CHF 89.–</td></tr>
<tr><td style="padding:.3em;border-bottom:1px solid #ddd">Shipping</td><td style="padding:.3em;border-bottom:1px solid #ddd;text-align:right">CHF 0.–</td></tr>
<tr><td style="padding:.3em"><b>Total (incl. VAT)</b></td><td style="padding:.3em;text-align:right"><b>CHF 89.–</b></td></tr>
</table>
<p>Payment method: invoice (see attachment)<br>Expected delivery: Thursday 26.11.2026</p>
<p><a href="https://www.digitec.ch/en/order/63218470" style="display:inline-block;background:#005598;color:#fff;padding:.5em 1em;border-radius:4px;text-decoration:none">Track my order</a></p>
<p style="font-size:small;color:#666">Any questions? Visit our <a href="https://www.digitec.ch/en/help">help centre</a>.<br>Digitec Galaxus AG, Pfingstweidstrasse 60b, 8005 Zurich</p>
</div>`,
    de: `<div style="font-family:Arial,sans-serif;max-width:560px">
<h2 style="color:#005598">Danke für deine Bestellung!</h2>
<p>Hallo Camille</p>
<p>Wir haben deine Bestellung <b>63218470</b> vom 24.11.2026 erhalten. Sobald das Paket unser Lager verlassen hat, bekommst du eine weitere E-Mail.</p>
<table style="border-collapse:collapse;width:100%">
<tr><td style="padding:.3em;border-bottom:1px solid #ddd">1 × Kabellose Bluetooth-Kopfhörer, Geräuschunterdrückung, schwarz</td><td style="padding:.3em;border-bottom:1px solid #ddd;text-align:right">CHF 89.–</td></tr>
<tr><td style="padding:.3em;border-bottom:1px solid #ddd">Versand</td><td style="padding:.3em;border-bottom:1px solid #ddd;text-align:right">CHF 0.–</td></tr>
<tr><td style="padding:.3em"><b>Total (inkl. MwSt.)</b></td><td style="padding:.3em;text-align:right"><b>CHF 89.–</b></td></tr>
</table>
<p>Zahlungsart: Rechnung (siehe Anhang)<br>Voraussichtliche Lieferung: Donnerstag, 26.11.2026</p>
<p><a href="https://www.digitec.ch/de/order/63218470" style="display:inline-block;background:#005598;color:#fff;padding:.5em 1em;border-radius:4px;text-decoration:none">Bestellung verfolgen</a></p>
<p style="font-size:small;color:#666">Fragen? Besuche unser <a href="https://www.digitec.ch/de/help">Hilfecenter</a>.<br>Digitec Galaxus AG, Pfingstweidstrasse 60b, 8005 Zürich</p>
</div>`,
    it: `<div style="font-family:Arial,sans-serif;max-width:560px">
<h2 style="color:#005598">Grazie per il tuo ordine!</h2>
<p>Ciao Camille,</p>
<p>Abbiamo ricevuto il tuo ordine <b>63218470</b> del 24.11.2026. Riceverai un'altra e-mail non appena il pacco avrà lasciato il nostro magazzino.</p>
<table style="border-collapse:collapse;width:100%">
<tr><td style="padding:.3em;border-bottom:1px solid #ddd">1 × Cuffie Bluetooth senza fili, cancellazione del rumore, nere</td><td style="padding:.3em;border-bottom:1px solid #ddd;text-align:right">CHF 89.–</td></tr>
<tr><td style="padding:.3em;border-bottom:1px solid #ddd">Spedizione</td><td style="padding:.3em;border-bottom:1px solid #ddd;text-align:right">CHF 0.–</td></tr>
<tr><td style="padding:.3em"><b>Totale (IVA incl.)</b></td><td style="padding:.3em;text-align:right"><b>CHF 89.–</b></td></tr>
</table>
<p>Metodo di pagamento: fattura (vedi allegato)<br>Consegna prevista: giovedì 26.11.2026</p>
<p><a href="https://www.digitec.ch/it/order/63218470" style="display:inline-block;background:#005598;color:#fff;padding:.5em 1em;border-radius:4px;text-decoration:none">Segui il mio ordine</a></p>
<p style="font-size:small;color:#666">Domande? Visita il nostro <a href="https://www.digitec.ch/it/help">centro assistenza</a>.<br>Digitec Galaxus AG, Pfingstweidstrasse 60b, 8005 Zurigo</p>
</div>`,
  },
  attachments: [{ name: "Facture_63218470.pdf", size: 86_214 }],
  explanation: {
    fr: `**Inoffensif.**

- Vous attendiez ce message : il correspond exactement à la commande que vous avez passée hier soir (un casque sans fil).
- L'expéditeur utilise le vrai domaine de la boutique : \`noreply@digitec.ch\`.
- Les liens mènent bien à \`www.digitec.ch\` (survolez-les pour le vérifier).
- La pièce jointe \`Facture_63218470.pdf\` est un simple PDF, pas un programme (\`.exe\`, \`.pdf.exe\`, \`.zip\`…).
- On ne vous demande rien : ni mot de passe, ni coordonnées bancaires, ni paiement urgent.

**Bon réflexe :** comparez toujours une confirmation de commande avec ce que vous avez vraiment acheté ; en cas de doute, vérifiez la commande directement dans votre compte sur le site.`,
    en: `**Harmless.**

- You were expecting this message: it matches exactly the order you placed yesterday evening (wireless headphones).
- The sender uses the shop's genuine domain: \`noreply@digitec.ch\`.
- The links really go to \`www.digitec.ch\` (hover them to check).
- The attachment \`Facture_63218470.pdf\` is a plain PDF, not a program (\`.exe\`, \`.pdf.exe\`, \`.zip\`…).
- Nothing is asked of you: no password, no bank details, no urgent payment.

**Good habit:** always compare an order confirmation with what you actually bought; if in doubt, check the order directly in your account on the website.`,
    de: `**Harmlos.**

- Sie haben diese Nachricht erwartet: Sie passt genau zu der Bestellung, die Sie gestern Abend aufgegeben haben (kabellose Kopfhörer).
- Der Absender verwendet die echte Domain des Shops: \`noreply@digitec.ch\`.
- Die Links führen wirklich zu \`www.digitec.ch\` (fahren Sie mit der Maus darüber, um es zu prüfen).
- Der Anhang \`Facture_63218470.pdf\` ist ein einfaches PDF und kein Programm (\`.exe\`, \`.pdf.exe\`, \`.zip\`…).
- Niemand verlangt etwas von Ihnen: kein Passwort, keine Bankdaten, keine dringende Zahlung.

**Richtiges Verhalten:** Vergleichen Sie eine Bestellbestätigung immer mit dem, was Sie wirklich gekauft haben; im Zweifel prüfen Sie die Bestellung direkt in Ihrem Konto auf der Website.`,
    it: `**Innocuo.**

- Lei aspettava questo messaggio: corrisponde esattamente all'ordine che ha fatto ieri sera (delle cuffie senza fili).
- Il mittente usa il vero dominio del negozio: \`noreply@digitec.ch\`.
- I link portano davvero a \`www.digitec.ch\` (passi sopra con il mouse per verificarlo).
- L'allegato \`Facture_63218470.pdf\` è un semplice PDF, non un programma (\`.exe\`, \`.pdf.exe\`, \`.zip\`…).
- Non Le viene chiesto niente: né password, né dati bancari, né pagamenti urgenti.

**Buona abitudine:** confronti sempre una conferma d'ordine con quello che ha davvero comprato; in caso di dubbio, controlli l'ordine direttamente nel Suo account sul sito.`,
  },
};
