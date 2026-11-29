import { FakeEmail } from "../types";
import { STUDENT } from "./common";

export const EMAIL_LOTTERY: FakeEmail = {
  id: "lottery",
  attack: "advance-fee-scam",
  context: {
    fr: "Vous n'avez jamais joué à la loterie de votre vie.",
    en: "You have never played the lottery in your life.",
    de: "Sie haben in Ihrem Leben noch nie Lotto gespielt.",
    it: "Non ha mai giocato alla lotteria in vita Sua.",
  },
  date: "2026-11-21T03:47",
  from: {
    name: "Euro Millions Commission",
    address: "claims.euromillions@outlook.com",
  },
  replyTo: { name: "Dr. Martins", address: "dr.martins.claims@protonmail.com" },
  to: [STUDENT],
  subject: {
    fr: "FÉLICITATIONS !!! Vous avez gagné 850 000 €",
    en: "CONGRATULATIONS!!! You have won €850,000",
    de: "HERZLICHEN GLÜCKWUNSCH!!! Sie haben 850 000 € gewonnen",
    it: "CONGRATULAZIONI!!! Ha vinto 850 000 €",
  },
  html: {
    fr: `<h2 style="color:#c00">FÉLICITATIONS !!!</h2>
<p>Cher(e) gagnant(e),</p>
<p>Nous avons le plaisir de vous informer que votre adresse e-mail a été tirée au sort lors du tirage international Euro Millions.
Vous avez gagné la somme de <b>850 000,00 € (huit cent cinquante mille euros)</b>.</p>
<p>Pour recevoir votre gain, veuillez répondre à ce mail avec :</p>
<ul>
<li>une copie de votre carte d'identité ou passeport</li>
<li>votre adresse complète</li>
<li>votre numéro de téléphone</li>
</ul>
<p>Des <b>frais de dossier de 250 €</b> sont à payer par Western Union avant le virement de vos gains.
Merci de garder ce gain CONFIDENTIEL jusqu'au paiement.</p>
<p>Sincères salutations,<br>Dr. James Martins<br>Responsable des réclamations</p>`,
    en: `<h2 style="color:#c00">CONGRATULATIONS!!!</h2>
<p>Dear winner,</p>
<p>We are pleased to inform you that your email address has been selected in the Euro Millions international draw.
You have won the sum of <b>€850,000.00 (eight hundred and fifty thousand euros)</b>.</p>
<p>To receive your winnings, kindly reply to this mail with:</p>
<ul>
<li>a copy of your ID card or passport</li>
<li>your full address</li>
<li>your phone number</li>
</ul>
<p><b>Processing fees of €250</b> must be paid by Western Union before the transfer of your winnings.
Please keep this win CONFIDENTIAL until payment.</p>
<p>Sincerely yours,<br>Dr. James Martins<br>Claims manager</p>`,
    de: `<h2 style="color:#c00">HERZLICHEN GLÜCKWUNSCH!!!</h2>
<p>Lieber Gewinner,</p>
<p>Wir freuen uns, Ihnen mitzuteilen, dass Ihre E-Mail-Adresse bei der internationalen Euro-Millions-Ziehung ausgelost wurde.
Sie haben die Summe von <b>850 000,00 € (achthundertfünfzigtausend Euro)</b> gewonnen.</p>
<p>Um Ihren Gewinn zu erhalten, antworten Sie bitte auf diese Mail mit:</p>
<ul>
<li>einer Kopie Ihrer Identitätskarte oder Ihres Passes</li>
<li>Ihrer vollständigen Adresse</li>
<li>Ihrer Telefonnummer</li>
</ul>
<p><b>Bearbeitungsgebühren von 250 €</b> sind vor der Überweisung Ihres Gewinns per Western Union zu bezahlen.
Bitte halten Sie diesen Gewinn bis zur Auszahlung VERTRAULICH.</p>
<p>Mit freundlichen Grüssen<br>Dr. James Martins<br>Leiter der Gewinnabteilung</p>`,
    it: `<h2 style="color:#c00">CONGRATULAZIONI!!!</h2>
<p>Caro/a vincitore/vincitrice,</p>
<p>Siamo lieti di informarla che il suo indirizzo e-mail è stato estratto durante l'estrazione internazionale Euro Millions.
Ha vinto la somma di <b>850 000,00 € (ottocentocinquantamila euro)</b>.</p>
<p>Per ricevere la vincita, la preghiamo di rispondere a questa mail con:</p>
<ul>
<li>una copia della sua carta d'identità o del passaporto</li>
<li>il suo indirizzo completo</li>
<li>il suo numero di telefono</li>
</ul>
<p>Delle <b>spese di pratica di 250 €</b> devono essere pagate tramite Western Union prima del versamento della vincita.
La preghiamo di tenere questa vincita CONFIDENZIALE fino al pagamento.</p>
<p>Distinti saluti,<br>Dr. James Martins<br>Responsabile reclami</p>`,
  },
  explanation: {
    fr: `**Dangereux** : arnaque à l'avance de frais.

- On ne peut pas gagner à un jeu auquel on n'a pas joué, et aucune loterie ne tire au sort des adresses e-mail.
- L'expéditeur utilise une messagerie gratuite (\`outlook.com\`), et la réponse partira vers une autre adresse (\`Répondre à\` : \`dr.martins.claims@protonmail.com\`).
- On vous demande de payer des « frais de dossier » avant de recevoir l'argent : c'est le principe même de l'arnaque. Les gains, eux, n'existent pas.
- On vous demande une copie de votre carte d'identité, votre adresse et votre téléphone, ainsi que le secret.

Si vous répondiez, vous perdriez les 250 € (puis d'autres « frais »), et les escrocs pourraient utiliser votre pièce d'identité pour usurper votre identité.

**Bon réflexe :** supprimez ce genre de message sans y répondre : une réponse prouve que votre adresse est active et vous attire encore plus d'arnaques.`,
    en: `**Dangerous**: advance-fee scam.

- You cannot win a game you did not play, and no lottery draws email addresses.
- The sender uses a free webmail (\`outlook.com\`), and replies would go to another address (\`Reply-To\`: \`dr.martins.claims@protonmail.com\`).
- You are asked to pay "processing fees" before receiving the money: that is the very principle of the scam. The winnings do not exist.
- You are asked for a copy of your ID card, your address and your phone number, and to keep it secret.

If you replied, you would lose the €250 (then more "fees"), and the scammers could use your ID to steal your identity.

**Good habit:** delete this kind of message without replying: a reply proves that your address is active and brings you even more scams.`,
    de: `**Gefährlich**: Vorschussbetrug.

- Man kann kein Spiel gewinnen, bei dem man nicht mitgespielt hat, und keine Lotterie lost E-Mail-Adressen aus.
- Der Absender benutzt einen kostenlosen Maildienst (\`outlook.com\`), und Antworten gehen an eine andere Adresse (\`Antwort an\`: \`dr.martins.claims@protonmail.com\`).
- Sie sollen «Bearbeitungsgebühren» bezahlen, bevor Sie das Geld erhalten: Genau das ist der Trick. Den Gewinn gibt es gar nicht.
- Man verlangt eine Kopie Ihrer Identitätskarte, Ihre Adresse und Ihre Telefonnummer, und Sie sollen alles geheim halten.

Wenn Sie antworten würden, wären die 250 € weg (und danach weitere «Gebühren»), und die Betrüger könnten mit Ihrem Ausweis Ihre Identität missbrauchen.

**Richtiges Verhalten:** Löschen Sie solche Nachrichten, ohne zu antworten: Eine Antwort beweist, dass Ihre Adresse aktiv ist, und bringt Ihnen noch mehr Betrugsversuche.`,
    it: `**Pericoloso**: truffa dell'anticipo.

- Non si può vincere a un gioco a cui non si è partecipato, e nessuna lotteria estrae indirizzi e-mail.
- Il mittente usa una webmail gratuita (\`outlook.com\`), e le risposte andrebbero a un altro indirizzo (\`Rispondi a\`: \`dr.martins.claims@protonmail.com\`).
- Le chiedono di pagare delle «spese di pratica» prima di ricevere il denaro: è proprio il principio della truffa. La vincita non esiste.
- Le chiedono una copia della carta d'identità, l'indirizzo e il numero di telefono, e di mantenere il segreto.

Se rispondesse, perderebbe i 250 € (e poi altre «spese»), e i truffatori potrebbero usare il Suo documento per rubarle l'identità.

**Buona abitudine:** cancelli questo tipo di messaggio senza rispondere: una risposta dimostra che il Suo indirizzo è attivo e Le attira ancora più truffe.`,
  },
};
