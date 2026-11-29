import { FakeEmail } from "../types";
import { STUDENT } from "./common";

export const EMAIL_GROUP_PROJECT: FakeEmail = {
  id: "group-project",
  context: {
    fr: "Vous préparez une présentation sur le **Rhône** avec Léa et Noah, deux participants de votre cours. Il a été convenu que Léa enverrait la dernière version ce soir.",
    en: "You are preparing a presentation on the **Rhône** with Léa and Noah, two participants of your course. You agreed that Léa would send you the latest version tonight.",
    de: "Sie bereiten mit Léa und Noah, zwei Teilnehmenden Ihres Kurses, einen Vortrag über die **Rhone** vor. Es wurde abgemacht, dass Léa heute Abend die neueste Version schickt.",
    it: "Lei sta preparando una presentazione sul **Rodano** con Léa e Noah, due partecipanti del Suo corso. È stato concordato che Léa avrebbe mandato l'ultima versione stasera.",
  },
  date: "2026-11-25T21:38",
  from: { name: "Léa Rossi", address: "lea.rossi@eduvaud.ch" },
  to: [STUDENT],
  cc: [{ name: "Noah Keller", address: "noah.keller@eduvaud.ch" }],
  subject: {
    fr: "prés Rhône (version finale ?? 😅)",
    en: "Rhône pres (final version?? 😅)",
    de: "Rhone-Präsi (Endversion?? 😅)",
    it: "presentazione Rodano (versione finale?? 😅)",
  },
  html: {
    fr: `<p>Coucou !</p>
<p>Voilà la dernière version de la prés 🙂 J'ai ajouté la partie sur le glacier du Rhône et j'ai changé les couleurs des slides parce que c'était trop sombre.</p>
<p>Noah, tu peux encore checker les sources de ta partie sur le Léman ? Et Camille, tu fais la conclusion comme on a dit ?</p>
<p>On répète demain à la pause ?</p>
<p>Bonne nuit !<br>Léa</p>`,
    en: `<p>Hey!</p>
<p>Here's the latest version of the pres 🙂 I added the part about the Rhône Glacier and changed the slide colours because it was way too dark.</p>
<p>Noah, can you still check the sources for your part on Lake Geneva? And Camille, you're doing the conclusion like we said, right?</p>
<p>Shall we rehearse tomorrow at break?</p>
<p>Night!<br>Léa</p>`,
    de: `<p>Hoi zäme!</p>
<p>Hier ist die neuste Version der Präsi 🙂 Ich habe den Teil über den Rhonegletscher ergänzt und die Farben der Folien geändert, weil es viel zu dunkel war.</p>
<p>Noah, kannst du noch die Quellen von deinem Teil über den Genfersee checken? Und Camille, du machst den Schluss, wie abgemacht, oder?</p>
<p>Proben wir morgen in der Pause?</p>
<p>Gute Nacht!<br>Léa</p>`,
    it: `<p>Ciao!</p>
<p>Ecco l'ultima versione della presentazione 🙂 Ho aggiunto la parte sul ghiacciaio del Rodano e ho cambiato i colori delle slide perché era troppo scuro.</p>
<p>Noah, puoi ancora controllare le fonti della tua parte sul Lemano? E Camille, fai tu la conclusione come avevamo detto?</p>
<p>Proviamo domani durante la pausa?</p>
<p>Buonanotte!<br>Léa</p>`,
  },
  attachments: [{ name: "presentation_groupe_rhone.pptx", size: 4_404_019 }],
  explanation: {
    fr: `**Inoffensif.**

- Le message est attendu : Léa avait dit qu'elle enverrait la dernière version ce soir.
- L'adresse \`lea.rossi@eduvaud.ch\` est l'adresse du centre de formation que vous connaissez, et Noah (\`noah.keller@eduvaud.ch\`) est en copie, comme il se doit pour un travail de groupe.
- Le contenu est cohérent avec votre projet (glacier du Rhône, Léman, répartition des parties) et le ton est bien celui de Léa.
- La pièce jointe est un \`.pptx\`, un fichier PowerPoint normal, et non un \`.pptm\` (qui peut contenir des macros) ni un programme.

**Bon réflexe :** même venant d'une personne de votre groupe, méfiez-vous d'un fichier inattendu ou à l'extension bizarre et demandez-lui par un autre moyen (message, en cours) si l'envoi vient bien de lui ou d'elle. Et si un document vous demande d'« activer les macros », refusez.`,
    en: `**Harmless.**

- The message is expected: Léa said she would send the latest version tonight.
- The address \`lea.rossi@eduvaud.ch\` is the training-centre address you know, and Noah (\`noah.keller@eduvaud.ch\`) is in copy, as he should be for a group project.
- The content fits your project (Rhône Glacier, Lake Geneva, who does which part) and the tone really sounds like Léa.
- The attachment is a \`.pptx\`, a normal PowerPoint file, not a \`.pptm\` (which can contain macros) or a program.

**Good habit:** even from a fellow participant, be wary of an unexpected file or a strange extension, and ask them through another channel (text message, during the course) whether they really sent it. And if a document asks you to "enable macros", say no.`,
    de: `**Harmlos.**

- Die Nachricht ist erwartet: Léa hat gesagt, dass sie heute Abend die neueste Version schickt.
- Die Adresse \`lea.rossi@eduvaud.ch\` ist die Adresse des Weiterbildungszentrums, die Sie kennen, und Noah (\`noah.keller@eduvaud.ch\`) ist in Kopie, wie es sich für eine Gruppenarbeit gehört.
- Der Inhalt passt zu Ihrem Projekt (Rhonegletscher, Genfersee, Aufteilung der Teile) und der Ton ist typisch für Léa.
- Der Anhang ist eine \`.pptx\`-Datei, eine normale PowerPoint-Datei, und keine \`.pptm\`-Datei (die Makros enthalten kann) und auch kein Programm.

**Richtiges Verhalten:** Seien Sie auch bei anderen Kursteilnehmenden vorsichtig mit unerwarteten Dateien oder seltsamen Endungen und fragen Sie auf einem anderen Weg nach (Nachricht, im Kurs), ob die Datei wirklich von ihnen kommt. Und wenn ein Dokument verlangt, dass Sie «Makros aktivieren», lehnen Sie ab.`,
    it: `**Innocuo.**

- Il messaggio è atteso: Léa aveva detto che avrebbe mandato l'ultima versione stasera.
- L'indirizzo \`lea.rossi@eduvaud.ch\` è l'indirizzo del centro di formazione che Lei conosce, e Noah (\`noah.keller@eduvaud.ch\`) è in copia, com'è normale per un lavoro di gruppo.
- Il contenuto è coerente con il Suo progetto (ghiacciaio del Rodano, Lemano, divisione delle parti) e il tono è proprio quello di Léa.
- L'allegato è un \`.pptx\`, un normale file PowerPoint, non un \`.pptm\` (che può contenere macro) né un programma.

**Buona abitudine:** anche da parte di un altro partecipante del corso, diffidi di un file inatteso o con un'estensione strana e chieda con un altro mezzo (messaggio, a lezione) se l'ha mandato davvero. E se un documento Le chiede di «abilitare le macro», rifiuti.`,
  },
};
