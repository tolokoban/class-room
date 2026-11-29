import { FakeEmail } from "../types";
import { STUDENT } from "./common";

const BTC = "bc1q7h3xk9m2vtq5zr8wle4n0ycp6dfs2ga3ujx9ke";

export const EMAIL_SEXTORTION: FakeEmail = {
  id: "sextortion",
  attack: "sextortion",
  context: {
    fr: "Il y a quelques années, vous avez utilisé le mot de passe « Soleil2019! » sur un site de jeux en ligne.",
    en: 'A few years ago, you used the password "Soleil2019!" on an online games website.',
    de: "Vor ein paar Jahren haben Sie auf einer Website für Onlinespiele das Passwort «Soleil2019!» benutzt.",
    it: "Qualche anno fa Lei ha usato la password «Soleil2019!» su un sito di giochi online.",
  },
  date: "2026-11-18T03:27",
  from: STUDENT,
  to: [STUDENT],
  subject: {
    fr: "Camille, ton mot de passe est Soleil2019!",
    en: "Camille, your password is Soleil2019!",
    de: "Camille, dein Passwort ist Soleil2019!",
    it: "Camille, la tua password è Soleil2019!",
  },
  html: {
    fr: `<p>Salut Camille,</p>
<p>Comme tu vois, je connais ton mot de passe : <b>Soleil2019!</b><br>
Et je t'ai envoyé ce message depuis TON propre compte.</p>
<p>J'ai piraté ton ordinateur il y a plusieurs mois. J'ai activé ta webcam et enregistré des vidéos de toi. J'ai aussi copié tous tes contacts (famille, amis, collègues).</p>
<p>Si tu veux que tout ça reste secret, tu dois payer <b>800 €</b> en bitcoin à cette adresse :</p>
<p style="font-family:monospace;background:#eee;padding:.5em">${BTC}</p>
<p>Tu as <b>48 heures</b>. Si je ne reçois pas l'argent, j'envoie les vidéos à TOUS tes contacts.<br>
Ne réponds pas à ce message et n'en parle à personne, sinon j'envoie tout immédiatement.</p>`,
    en: `<p>Hi Camille,</p>
<p>As you can see, I know your password: <b>Soleil2019!</b><br>
And I sent you this message from YOUR own account.</p>
<p>I hacked your computer several months ago. I activated your webcam and recorded videos of you. I also copied all your contacts (family, friends, colleagues).</p>
<p>If you want all this to stay secret, you must pay <b>800 €</b> in bitcoin to this address:</p>
<p style="font-family:monospace;background:#eee;padding:.5em">${BTC}</p>
<p>You have <b>48 hours</b>. If I don't receive the money, I send the videos to ALL your contacts.<br>
Don't reply to this message and don't tell anyone, or I send everything immediately.</p>`,
    de: `<p>Hallo Camille</p>
<p>Wie du siehst, kenne ich dein Passwort: <b>Soleil2019!</b><br>
Und ich habe dir diese Nachricht von DEINEM eigenen Konto geschickt.</p>
<p>Ich habe deinen Computer vor mehreren Monaten gehackt. Ich habe deine Webcam eingeschaltet und Videos von dir aufgenommen. Ich habe auch alle deine Kontakte kopiert (Familie, Freunde, Arbeitskollegen).</p>
<p>Wenn du willst, dass das alles geheim bleibt, musst du <b>800 €</b> in Bitcoin an diese Adresse zahlen:</p>
<p style="font-family:monospace;background:#eee;padding:.5em">${BTC}</p>
<p>Du hast <b>48 Stunden</b>. Wenn ich das Geld nicht bekomme, schicke ich die Videos an ALLE deine Kontakte.<br>
Antworte nicht auf diese Nachricht und erzähl niemandem davon, sonst schicke ich sofort alles.</p>`,
    it: `<p>Ciao Camille,</p>
<p>Come vedi, conosco la tua password: <b>Soleil2019!</b><br>
E ti ho mandato questo messaggio dal TUO stesso account.</p>
<p>Ho hackerato il tuo computer diversi mesi fa. Ho attivato la tua webcam e registrato dei video di te. Ho anche copiato tutti i tuoi contatti (famiglia, amici, colleghi).</p>
<p>Se vuoi che tutto questo resti segreto, devi pagare <b>800 €</b> in bitcoin a questo indirizzo:</p>
<p style="font-family:monospace;background:#eee;padding:.5em">${BTC}</p>
<p>Hai <b>48 ore</b>. Se non ricevo i soldi, mando i video a TUTTI i tuoi contatti.<br>
Non rispondere a questo messaggio e non parlarne con nessuno, altrimenti mando tutto subito.</p>`,
  },
  explanation: {
    fr: `**Dangereux** : chantage (*sextorsion*).

- Ce message est envoyé en masse à des milliers de personnes : il ne contient rien de précis sur vous, à part votre prénom et un vieux mot de passe.
- Le mot de passe \`Soleil2019!\` vient d'une ancienne fuite de données du site de jeux où vous l'avez utilisé. Vous pouvez vérifier si votre adresse fait partie d'une fuite sur \`haveibeenpwned.com\`.
- L'expéditeur semble être votre propre adresse \`camille.dupont@eduvaud.ch\`, mais le champ « De » d'un e-mail peut être falsifié très facilement : votre compte n'a pas été piraté.
- Menace, délai de 48 h, paiement en bitcoin et « n'en parle à personne » : ce sont les signes typiques d'un chantage. Il n'y a aucune vidéo.

Si vous payiez, l'argent serait perdu et votre adresse serait notée comme celle d'une personne qui paie, donc la cible d'autres chantages.

**Bon réflexe :** ne payez pas et ne répondez pas ; changez ce mot de passe partout où vous l'utilisez encore ; parlez-en à une personne de confiance ou à votre support informatique et signalez le message (en Suisse : formulaire de signalement de l'OFCS sur \`ncsc.admin.ch\` ; en France : \`cybermalveillance.gouv.fr\`).`,
    en: `**Dangerous**: blackmail (*sextortion*).

- This message is sent massively to thousands of people: it contains nothing specific about you, except your first name and an old password.
- The password \`Soleil2019!\` comes from an old data leak of the games website where you used it. You can check whether your address is part of a leak on \`haveibeenpwned.com\`.
- The sender seems to be your own address \`camille.dupont@eduvaud.ch\`, but the "From" field of an email can be forged very easily: your account was not hacked.
- Threat, 48-hour deadline, payment in bitcoin and "don't tell anyone": these are the typical signs of blackmail. There is no video.

If you paid, the money would be lost and your address would be listed as belonging to someone who pays, and therefore the target of more blackmail.

**Good habit:** don't pay and don't reply; change this password everywhere you still use it; talk to someone you trust or to your IT support and report the message (in Switzerland: the NCSC report form on \`ncsc.admin.ch\`; in France: \`cybermalveillance.gouv.fr\`).`,
    de: `**Gefährlich**: Erpressung (*Sextortion*).

- Diese Nachricht wird massenhaft an Tausende von Personen verschickt: Sie enthält nichts Genaues über Sie, ausser Ihrem Vornamen und einem alten Passwort.
- Das Passwort \`Soleil2019!\` stammt aus einem alten Datenleck der Spiele-Website, auf der Sie es benutzt haben. Auf \`haveibeenpwned.com\` können Sie prüfen, ob Ihre Adresse in einem Datenleck vorkommt.
- Der Absender scheint Ihre eigene Adresse \`camille.dupont@eduvaud.ch\` zu sein, aber das Feld «Von» einer E-Mail lässt sich sehr leicht fälschen: Ihr Konto wurde nicht gehackt.
- Drohung, Frist von 48 Stunden, Zahlung in Bitcoin und «erzähl niemandem davon»: Das sind die typischen Zeichen einer Erpressung. Es gibt kein Video.

Wenn Sie zahlen würden, wäre das Geld verloren, und Ihre Adresse wäre als die einer Person bekannt, die zahlt, also das Ziel weiterer Erpressungen.

**Richtiges Verhalten:** Zahlen Sie nicht und antworten Sie nicht; ändern Sie dieses Passwort überall, wo Sie es noch benutzen; sprechen Sie mit einer Vertrauensperson oder Ihrem IT-Support und melden Sie die Nachricht (in der Schweiz: Meldeformular des BACS auf \`ncsc.admin.ch\`; in Frankreich: \`cybermalveillance.gouv.fr\`).`,
    it: `**Pericoloso**: ricatto (*sextortion*).

- Questo messaggio viene inviato in massa a migliaia di persone: non contiene niente di preciso su di Lei, a parte il Suo nome e una vecchia password.
- La password \`Soleil2019!\` proviene da una vecchia fuga di dati del sito di giochi dove l'ha usata. Può verificare se il Suo indirizzo fa parte di una fuga su \`haveibeenpwned.com\`.
- Il mittente sembra essere il Suo stesso indirizzo \`camille.dupont@eduvaud.ch\`, ma il campo «Da» di un'e-mail si può falsificare molto facilmente: il Suo account non è stato violato.
- Minaccia, scadenza di 48 ore, pagamento in bitcoin e «non parlarne con nessuno»: sono i segni tipici di un ricatto. Non c'è nessun video.

Se pagasse, i soldi sarebbero persi e il Suo indirizzo verrebbe segnato come quello di una persona che paga, quindi il bersaglio di altri ricatti.

**Buona abitudine:** non paghi e non risponda; cambi questa password ovunque la usi ancora; ne parli con una persona di fiducia o con il Suo supporto informatico e segnali il messaggio (in Svizzera: modulo di segnalazione dell'UFCS su \`ncsc.admin.ch\`; in Francia: \`cybermalveillance.gouv.fr\`).`,
  },
};
