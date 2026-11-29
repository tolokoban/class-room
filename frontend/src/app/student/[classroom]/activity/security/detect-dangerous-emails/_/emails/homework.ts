import { FakeEmail } from "../types";
import { STUDENT } from "./common";

export const EMAIL_HOMEWORK: FakeEmail = {
  id: "homework",
  context: {
    fr: "Vous suivez un cours de géographie en formation continue. M. Favre est votre enseignant.",
    en: "You follow a continuing-education course in geography. Mr Favre is your teacher.",
    de: "Sie besuchen einen Weiterbildungskurs in Geografie. Herr Favre ist Ihr Kursleiter.",
    it: "Lei segue un corso di geografia in formazione continua. Il signor Favre è il Suo docente.",
  },
  date: "2026-11-23T17:42",
  from: { name: "Julien Favre", address: "julien.favre@eduvaud.ch" },
  to: [{ name: "Géographie FC-2026", address: "fc-geographie-2026@eduvaud.ch" }],
  bcc: [STUDENT],
  subject: {
    fr: "Géographie : exposés de jeudi",
    en: "Geography: Thursday's presentations",
    de: "Geografie: Vorträge am Donnerstag",
    it: "Geografia: presentazioni di giovedì",
  },
  html: {
    fr: `<p>Bonjour à toutes et à tous,</p>
<p>Je vous rappelle que les exposés sur les fleuves d'Europe commencent <b>jeudi</b>.
L'ordre de passage est affiché sur la page du cours dans
<a href="https://moodle.eduvaud.ch/course/view.php?id=4821">Moodle</a>.</p>
<p>Pensez à apporter votre présentation sur une clé USB ou à la déposer dans Moodle avant mercredi soir.</p>
<p>Bonne soirée,<br>J. Favre</p>`,
    en: `<p>Hello everyone,</p>
<p>A reminder that the presentations on the rivers of Europe start on <b>Thursday</b>.
The order is posted on the course page in
<a href="https://moodle.eduvaud.ch/course/view.php?id=4821">Moodle</a>.</p>
<p>Remember to bring your presentation on a USB stick or to upload it to Moodle before Wednesday evening.</p>
<p>Have a nice evening,<br>J. Favre</p>`,
    de: `<p>Guten Tag</p>
<p>Ich erinnere Sie daran, dass die Vorträge über die Flüsse Europas am <b>Donnerstag</b> beginnen.
Die Reihenfolge steht auf der Kursseite in
<a href="https://moodle.eduvaud.ch/course/view.php?id=4821">Moodle</a>.</p>
<p>Bitte bringen Sie Ihre Präsentation auf einem USB-Stick mit oder laden Sie sie bis Mittwochabend in Moodle hoch.</p>
<p>Einen schönen Abend<br>J. Favre</p>`,
    it: `<p>Buongiorno a tutte e a tutti,</p>
<p>Vi ricordo che le presentazioni sui fiumi d'Europa iniziano <b>giovedì</b>.
L'ordine è pubblicato sulla pagina del corso in
<a href="https://moodle.eduvaud.ch/course/view.php?id=4821">Moodle</a>.</p>
<p>Ricordatevi di portare la presentazione su una chiavetta USB o di caricarla su Moodle entro mercoledì sera.</p>
<p>Buona serata,<br>J. Favre</p>`,
  },
  explanation: {
    fr: `**Inoffensif.**

- L'expéditeur est votre enseignant, avec l'adresse officielle du centre de formation (\`@eduvaud.ch\`).
- Vous êtes en copie cachée (Cci) : c'est normal pour un envoi à tout le groupe, cela protège les adresses des participants.
- Le lien mène vraiment à \`moodle.eduvaud.ch\`, la plateforme du centre de formation (survolez-le pour le vérifier).
- Aucune urgence, aucune menace, aucune demande de mot de passe ou d'argent.

**Bon réflexe :** même pour un message attendu, survolez les liens avant de cliquer.`,
    en: `**Harmless.**

- The sender is your teacher, using the training centre's official address (\`@eduvaud.ch\`).
- You are in blind copy (Bcc): this is normal when writing to the whole group, it protects the participants' addresses.
- The link really goes to \`moodle.eduvaud.ch\`, the training centre's platform (hover it to check).
- No urgency, no threat, no request for a password or for money.

**Good habit:** even for an expected message, hover the links before clicking.`,
    de: `**Harmlos.**

- Der Absender ist Ihr Kursleiter, mit der offiziellen Adresse des Weiterbildungszentrums (\`@eduvaud.ch\`).
- Sie sind in Blindkopie (Bcc): Das ist bei einer Nachricht an die ganze Kursgruppe normal und schützt die Adressen der Teilnehmenden.
- Der Link führt wirklich zu \`moodle.eduvaud.ch\`, der Plattform des Weiterbildungszentrums (fahren Sie mit der Maus darüber, um es zu prüfen).
- Keine Dringlichkeit, keine Drohung, keine Frage nach einem Passwort oder nach Geld.

**Richtiges Verhalten:** Fahren Sie auch bei einer erwarteten Nachricht zuerst mit der Maus über die Links, bevor Sie klicken.`,
    it: `**Innocuo.**

- Il mittente è il Suo docente, con l'indirizzo ufficiale del centro di formazione (\`@eduvaud.ch\`).
- Lei è in copia nascosta (Ccn): è normale per un invio a tutto il gruppo, protegge gli indirizzi dei partecipanti.
- Il link porta davvero a \`moodle.eduvaud.ch\`, la piattaforma del centro di formazione (passi sopra con il mouse per verificarlo).
- Nessuna urgenza, nessuna minaccia, nessuna richiesta di password o di denaro.

**Buona abitudine:** anche per un messaggio atteso, passi con il mouse sui link prima di cliccare.`,
  },
};
