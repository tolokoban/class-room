import { FakeEmail } from "../types";
import { STUDENT } from "./common";

export const EMAIL_CLUB_TYPOS: FakeEmail = {
  id: "club-typos",
  context: {
    fr: "Vous jouez au basket dans l'équipe seniors du **BBC Morges**. Votre entraîneur, Marco Bianchi, écrit toujours depuis son adresse Gmail personnelle et il est connu pour son orthographe… créative.",
    en: "You play basketball in the senior team of **BBC Morges**. Your coach, Marco Bianchi, always writes from his personal Gmail address and is known for his… creative spelling.",
    de: "Sie spielen Basketball in der Seniorenmannschaft des **BBC Morges**. Ihr Trainer Marco Bianchi schreibt immer von seiner privaten Gmail-Adresse und ist für seine… kreative Rechtschreibung bekannt.",
    it: "Lei gioca a basket nella squadra seniores del **BBC Morges**. Il Suo allenatore, Marco Bianchi, scrive sempre dal suo indirizzo Gmail personale ed è noto per la sua ortografia… creativa.",
  },
  date: "2026-11-24T22:47",
  from: { name: "Marco Bianchi", address: "marco.bianchi.basket@gmail.com" },
  to: [{ name: "Marco Bianchi", address: "marco.bianchi.basket@gmail.com" }],
  bcc: [STUDENT],
  subject: {
    fr: "TOURNOIS SAMEDI !!! 🏀🏀🏀",
    en: "TOURNEMENT SATURDAY !!! 🏀🏀🏀",
    de: "TURNIR AM SAMSTAG !!! 🏀🏀🏀",
    it: "TORNEO SABBATO !!! 🏀🏀🏀",
  },
  html: {
    fr: `<p style="font-size:1.6em;color:#e65100"><b>SALUT A TOUS !!!! 🏀🔥</b></p>
<p>Comme dit a l'entrainement , samedi 28 novembre c'est le <span style="color:#d50000;font-size:1.3em"><b>TOURNOIS SENIORS</b></span> a la salle de Beausobre !!!</p>
<p><b>RENDEZ VOUS A 8H15</b> devant la salle , le premier match commence a 9h00 pile ⏰⏰</p>
<p style="color:#1565c0">N'oubliez pas : vos maillot (les deux couleur !!) , vos basquettes de salle , une gourde et un pic-nic pour midi 🥪</p>
<p>Ceux qui peuve faire du covoiturage avec leur voiture , merci de me le dire avant jeudi soir svp 🚗</p>
<p>Le planing des matchs est en piece jointe .</p>
<p style="font-size:1.4em;color:#2e7d32"><b>ON COMPTE SUR VOUS POUR GANIER !!! 💪💪💪</b></p>
<p>A samedi<br>Marco</p>`,
    en: `<p style="font-size:1.6em;color:#e65100"><b>HI EVERYBODY !!!! 🏀🔥</b></p>
<p>Like i said at practise , saturday 28 november is the <span style="color:#d50000;font-size:1.3em"><b>SENIOR TOURNEMENT</b></span> at the Beausobre gym !!!</p>
<p><b>MEETING AT 8.15</b> in front of the gym , first game start at 9.00 sharp ⏰⏰</p>
<p style="color:#1565c0">Dont forget : you're jerseys (both colour !!) , you're indoor shoes , a water bottle and a lunch for midday 🥪</p>
<p>Who can drive and take others for carpooling , please tell me untill thursday evening thx 🚗</p>
<p>The shedule of the games is in attachement .</p>
<p style="font-size:1.4em;color:#2e7d32"><b>WE COUNT ON YOU TO WINN !!! 💪💪💪</b></p>
<p>See you saturday<br>Marco</p>`,
    de: `<p style="font-size:1.6em;color:#e65100"><b>HALLO ZUSAMMEN !!!! 🏀🔥</b></p>
<p>Wie im Trainig gesagt , am samstag 28. November ist das <span style="color:#d50000;font-size:1.3em"><b>SENIOREN TURNIR</b></span> in der Halle Beausobre !!!</p>
<p><b>TREFFPUNKT UM 8.15</b> vor der Halle , das erste Spiel beginnt um 9.00 pünktlich ⏰⏰</p>
<p style="color:#1565c0">Vergest nicht : eure Trikos (beide farben !!) , eure Hallenschue , eine Trinkflasche und ein Piknik für den Mittag 🥪</p>
<p>Wer mit dem Auto fahren kan und andere mitnimt (Fahrgemeinschaft) , bitte gebt mir bis Donnerstag abend bescheid danke 🚗</p>
<p>Der Spielplan ist im Anhang .</p>
<p style="font-size:1.4em;color:#2e7d32"><b>WIR ZÄLEN AUF EUCH ZUM GEWINEN !!! 💪💪💪</b></p>
<p>Bis Samstag<br>Marco</p>`,
    it: `<p style="font-size:1.6em;color:#e65100"><b>CIAO A TUTTI !!!! 🏀🔥</b></p>
<p>Come detto al'allenamento , sabbato 28 novembre c'è il <span style="color:#d50000;font-size:1.3em"><b>TORNEO SENIORES</b></span> alla palestra di Beausobre !!!</p>
<p><b>APUNTAMENTO ALLE 8.15</b> davanti alla palestra , la prima partita comincia alle 9.00 in punto ⏰⏰</p>
<p style="color:#1565c0">Non dimenticate : le maglie (tutti e due i colori !!) , le scarpe da ginastica , una borraccia e un pranzo al sacco 🥪</p>
<p>Chi può guidare e dare un passagio agli altri , me lo dica entro giovedi sera grazie 🚗</p>
<p>Il programa delle partite è in alegato .</p>
<p style="font-size:1.4em;color:#2e7d32"><b>CONTIAMO SU DI VOI PER VICERE !!! 💪💪💪</b></p>
<p>A sabbato<br>Marco</p>`,
  },
  attachments: [{ name: "planning tournoi.pdf", size: 213_870 }],
  explanation: {
    fr: `**Inoffensif.**

- Les fautes d'orthographe et la mise en page maladroite (majuscules, couleurs, émojis) ne prouvent rien : c'est le style habituel de votre entraîneur. À l'inverse, beaucoup d'arnaques modernes sont écrites sans aucune faute.
- L'adresse \`marco.bianchi.basket@gmail.com\` est celle qu'il utilise toujours : vous la connaissez.
- Le message est attendu : le tournoi de samedi a été annoncé à l'entraînement.
- La pièce jointe \`planning tournoi.pdf\` est un simple PDF, pas un programme.
- On ne vous demande ni mot de passe, ni argent, ni données personnelles : seulement qui peut faire du covoiturage.

**Bon réflexe :** jugez un e-mail sur l'expéditeur, sur le fait que vous l'attendiez et sur ce qu'il vous demande, pas seulement sur l'orthographe. En cas de doute, demandez directement à votre entraîneur à l'entraînement.`,
    en: `**Harmless.**

- The spelling mistakes and the clumsy layout (capitals, colours, emojis) prove nothing: this is your coach's usual style. Conversely, many modern scams are written without a single mistake.
- The address \`marco.bianchi.basket@gmail.com\` is the one he always uses: you know it.
- The message is expected: Saturday's tournament was announced at practice.
- The attachment \`planning tournoi.pdf\` is a plain PDF, not a program.
- Nobody asks for a password, money or personal data: only who can drive for carpooling.

**Good habit:** judge an email by its sender, by whether you were expecting it and by what it asks of you, not just by its spelling. If in doubt, ask your coach directly at practice.`,
    de: `**Harmlos.**

- Die Rechtschreibfehler und das ungeschickte Layout (Grossbuchstaben, Farben, Emojis) beweisen nichts: Das ist der übliche Stil Ihres Trainers. Umgekehrt sind viele moderne Betrugsmails ganz ohne Fehler geschrieben.
- Die Adresse \`marco.bianchi.basket@gmail.com\` verwendet er immer: Sie kennen sie.
- Die Nachricht ist erwartet: Das Turnier am Samstag wurde im Training angekündigt.
- Der Anhang \`planning tournoi.pdf\` ist ein einfaches PDF und kein Programm.
- Niemand fragt nach einem Passwort, nach Geld oder nach persönlichen Daten: nur, wer eine Fahrgemeinschaft anbieten kann.

**Richtiges Verhalten:** Beurteilen Sie eine E-Mail nach dem Absender, danach, ob Sie sie erwartet haben, und danach, was sie von Ihnen verlangt, nicht nur nach der Rechtschreibung. Im Zweifel fragen Sie Ihren Trainer direkt im Training.`,
    it: `**Innocuo.**

- Gli errori di ortografia e l'impaginazione maldestra (maiuscole, colori, emoji) non provano niente: è lo stile abituale del Suo allenatore. Al contrario, molte truffe moderne sono scritte senza nessun errore.
- L'indirizzo \`marco.bianchi.basket@gmail.com\` è quello che usa sempre: Lei lo conosce.
- Il messaggio è atteso: il torneo di sabato è stato annunciato all'allenamento.
- L'allegato \`planning tournoi.pdf\` è un semplice PDF, non un programma.
- Nessuno chiede una password, soldi o dati personali: solo chi può offrire un passaggio in auto.

**Buona abitudine:** giudichi un'e-mail dal mittente, dal fatto che se l'aspettava e da quello che Le chiede, non solo dall'ortografia. In caso di dubbio, chieda direttamente al Suo allenatore all'allenamento.`,
  },
};
