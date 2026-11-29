import { FakeEmail } from "../types";
import { STUDENT } from "./common";

export const EMAIL_EXAM_MACRO: FakeEmail = {
  id: "exam-macro",
  attack: "macro-virus",
  context: {
    fr: "Les examens de votre formation ont lieu en janvier. D'habitude, le secrétariat publie le planning sur Moodle.",
    en: "The exams of your course are in January. The secretariat usually publishes the schedule on Moodle.",
    de: "Die Prüfungen Ihrer Weiterbildung finden im Januar statt. Normalerweise veröffentlicht das Sekretariat den Plan auf Moodle.",
    it: "Gli esami della Sua formazione sono a gennaio. Di solito la segreteria pubblica il calendario su Moodle.",
  },
  date: "2026-11-25T14:36",
  from: {
    name: "Secrétariat - Planning des examens",
    address: "secretariat@eduvaud-planning.ch",
  },
  to: [STUDENT],
  subject: {
    fr: "Planning des examens de fin de semestre",
    en: "End-of-semester exam schedule",
    de: "Prüfungsplan Ende Semester",
    it: "Calendario degli esami di fine semestre",
  },
  html: {
    fr: `<p>Chères participantes, chers participants,</p>
<p>Vous trouverez en pièce jointe le planning des examens de fin de semestre (salles et horaires).</p>
<p>Le document est protégé. Si le contenu ne s'affiche pas, cliquez sur <b>« Activer la modification »</b> puis sur <b>« Activer le contenu »</b>.</p>
<p>Merci de le consulter rapidement, des changements de salle ont eu lieu.</p>
<p>Meilleures salutations,<br>Le secrétariat</p>`,
    en: `<p>Dear participants,</p>
<p>Please find attached the end-of-semester exam schedule (rooms and times).</p>
<p>The document is protected. If the content does not display, click <b>"Enable editing"</b> then <b>"Enable content"</b>.</p>
<p>Please check it quickly, some rooms have changed.</p>
<p>Best regards,<br>The secretariat</p>`,
    de: `<p>Liebe Teilnehmerinnen und Teilnehmer</p>
<p>Im Anhang finden Sie den Prüfungsplan für das Ende des Semesters (Räume und Zeiten).</p>
<p>Das Dokument ist geschützt. Wenn der Inhalt nicht angezeigt wird, klicken Sie auf <b>«Bearbeitung aktivieren»</b> und dann auf <b>«Inhalt aktivieren»</b>.</p>
<p>Bitte schauen Sie ihn rasch an, einige Räume haben geändert.</p>
<p>Freundliche Grüsse<br>Das Sekretariat</p>`,
    it: `<p>Gentili partecipanti,</p>
<p>In allegato trovate il calendario degli esami di fine semestre (aule e orari).</p>
<p>Il documento è protetto. Se il contenuto non viene visualizzato, cliccate su <b>«Abilita modifica»</b> e poi su <b>«Abilita contenuto»</b>.</p>
<p>Vi preghiamo di consultarlo rapidamente, alcune aule sono cambiate.</p>
<p>Cordiali saluti,<br>La segreteria</p>`,
  },
  attachments: [{ name: "Planning_examens_2027.xlsm", size: 98_304 }],
  explanation: {
    fr: `**Dangereux** : virus de macro (*macro-virus*).

- Le domaine \`eduvaud-planning.ch\` imite \`eduvaud.ch\` mais ce n'est pas le même : c'est un domaine sosie.
- Le canal est inhabituel : le secrétariat publie le planning sur Moodle, pas en pièce jointe d'un e-mail.
- La pièce jointe \`Planning_examens_2027.xlsm\` a l'extension \`.xlsm\` : c'est un fichier Excel qui contient des macros, c'est-à-dire de petits programmes.
- On vous demande de cliquer sur « Activer le contenu » : c'est justement ce qui autorise les macros à s'exécuter.

Si vous activiez le contenu, la macro téléchargerait et installerait un virus sur votre ordinateur.

**Bon réflexe :** n'activez jamais les macros d'un document reçu par e-mail, et vérifiez l'information sur le canal habituel (ici Moodle).`,
    en: `**Dangerous**: macro virus.

- The domain \`eduvaud-planning.ch\` imitates \`eduvaud.ch\` but is not the same: it is a lookalike domain.
- The channel is unusual: the secretariat publishes the schedule on Moodle, not as an email attachment.
- The attachment \`Planning_examens_2027.xlsm\` has the \`.xlsm\` extension: it is an Excel file containing macros, i.e. small programs.
- You are asked to click "Enable content": that is exactly what allows the macros to run.

If you enabled the content, the macro would download and install a virus on your computer.

**Good habit:** never enable the macros of a document received by email, and check the information on the usual channel (here Moodle).`,
    de: `**Gefährlich**: Makrovirus.

- Die Domain \`eduvaud-planning.ch\` ahmt \`eduvaud.ch\` nach, ist aber nicht dieselbe: Es ist eine Doppelgänger-Domain.
- Der Kanal ist ungewöhnlich: Das Sekretariat veröffentlicht den Plan auf Moodle, nicht als E-Mail-Anhang.
- Der Anhang \`Planning_examens_2027.xlsm\` hat die Endung \`.xlsm\`: Das ist eine Excel-Datei mit Makros, also kleinen Programmen.
- Man fordert Sie auf, auf «Inhalt aktivieren» zu klicken: Genau das erlaubt den Makros, ausgeführt zu werden.

Wenn Sie den Inhalt aktivieren würden, würde das Makro einen Virus herunterladen und auf Ihrem Computer installieren.

**Richtiges Verhalten:** Aktivieren Sie nie die Makros eines Dokuments, das Sie per E-Mail bekommen haben, und prüfen Sie die Information über den üblichen Kanal (hier Moodle).`,
    it: `**Pericoloso**: virus macro (*macro-virus*).

- Il dominio \`eduvaud-planning.ch\` imita \`eduvaud.ch\` ma non è lo stesso: è un dominio sosia.
- Il canale è insolito: la segreteria pubblica il calendario su Moodle, non come allegato di un'e-mail.
- L'allegato \`Planning_examens_2027.xlsm\` ha l'estensione \`.xlsm\`: è un file Excel che contiene delle macro, cioè dei piccoli programmi.
- Le chiedono di cliccare su «Abilita contenuto»: è proprio ciò che permette alle macro di essere eseguite.

Se abilitasse il contenuto, la macro scaricherebbe e installerebbe un virus sul Suo computer.

**Buona abitudine:** non abiliti mai le macro di un documento ricevuto per e-mail e verifichi l'informazione sul canale abituale (qui Moodle).`,
  },
};
