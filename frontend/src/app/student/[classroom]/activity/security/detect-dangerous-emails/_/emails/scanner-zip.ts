import { FakeEmail } from "../types";
import { STUDENT } from "./common";

export const EMAIL_SCANNER_ZIP: FakeEmail = {
  id: "scanner-zip",
  attack: "ransomware",
  context: {
    fr: "Votre centre de formation a des photocopieuses qui peuvent numériser des documents et les envoyer par e-mail.",
    en: "Your training centre has photocopiers that can scan documents and send them by email.",
    de: "Ihr Weiterbildungszentrum hat Kopiergeräte, die Dokumente scannen und per E-Mail verschicken können.",
    it: "Il Suo centro di formazione ha delle fotocopiatrici che possono scansionare documenti e inviarli per e-mail.",
  },
  date: "2026-11-26T07:58",
  from: {
    name: {
      fr: "Numérisation / Scanner",
      en: "Scanning / Scanner",
      de: "Scannen / Scanner",
      it: "Scansione / Scanner",
    },
    address: "scanner@docs-scan-service.com",
  },
  to: [STUDENT],
  subject: {
    fr: "Document numérisé : Bulletin_notes_1er_semestre",
    en: "Scanned document: Bulletin_notes_1er_semestre",
    de: "Gescanntes Dokument: Bulletin_notes_1er_semestre",
    it: "Documento scansionato: Bulletin_notes_1er_semestre",
  },
  html: {
    fr: `<p>Un document a été numérisé et vous est envoyé.</p>
<table style="font-family:monospace;font-size:90%">
<tr><td>Appareil :</td><td>MFP-SCAN-03</td></tr>
<tr><td>Nom du document :</td><td>Bulletin_notes_1er_semestre</td></tr>
<tr><td>Pages :</td><td>4</td></tr>
<tr><td>Format :</td><td>ZIP (compressé)</td></tr>
</table>
<p>Le document est protégé pour des raisons de confidentialité.<br>
<b>Mot de passe de l'archive : 2611</b></p>
<p><i>Ceci est un message automatique, merci de ne pas répondre.</i></p>`,
    en: `<p>A document has been scanned and sent to you.</p>
<table style="font-family:monospace;font-size:90%">
<tr><td>Device:</td><td>MFP-SCAN-03</td></tr>
<tr><td>Document name:</td><td>Bulletin_notes_1er_semestre</td></tr>
<tr><td>Pages:</td><td>4</td></tr>
<tr><td>Format:</td><td>ZIP (compressed)</td></tr>
</table>
<p>The document is protected for confidentiality reasons.<br>
<b>Archive password: 2611</b></p>
<p><i>This is an automatic message, please do not reply.</i></p>`,
    de: `<p>Ein Dokument wurde gescannt und an Sie gesendet.</p>
<table style="font-family:monospace;font-size:90%">
<tr><td>Gerät:</td><td>MFP-SCAN-03</td></tr>
<tr><td>Dokumentname:</td><td>Bulletin_notes_1er_semestre</td></tr>
<tr><td>Seiten:</td><td>4</td></tr>
<tr><td>Format:</td><td>ZIP (komprimiert)</td></tr>
</table>
<p>Das Dokument ist aus Gründen der Vertraulichkeit geschützt.<br>
<b>Passwort des Archivs: 2611</b></p>
<p><i>Dies ist eine automatische Nachricht, bitte nicht antworten.</i></p>`,
    it: `<p>Un documento è stato scansionato e le è stato inviato.</p>
<table style="font-family:monospace;font-size:90%">
<tr><td>Apparecchio:</td><td>MFP-SCAN-03</td></tr>
<tr><td>Nome del documento:</td><td>Bulletin_notes_1er_semestre</td></tr>
<tr><td>Pagine:</td><td>4</td></tr>
<tr><td>Formato:</td><td>ZIP (compresso)</td></tr>
</table>
<p>Il documento è protetto per motivi di riservatezza.<br>
<b>Password dell'archivio: 2611</b></p>
<p><i>Questo è un messaggio automatico, si prega di non rispondere.</i></p>`,
  },
  attachments: [{ name: "Scan_2026-11-26.zip", size: 319_488 }],
  explanation: {
    fr: `**Dangereux** : rançongiciel (*ransomware*).

- L'adresse \`scanner@docs-scan-service.com\` vient d'un domaine externe inconnu : une photocopieuse du centre de formation enverrait depuis \`@eduvaud.ch\`.
- Le nom « Bulletin_notes_1er_semestre » est un appât : il joue sur votre curiosité (qui ne voudrait pas voir les notes ?).
- La pièce jointe \`Scan_2026-11-26.zip\` est une archive protégée par mot de passe (\`2611\`) : l'antivirus ne peut pas analyser ce qu'elle contient. C'est exactement pour ça que les pirates le font.
- Personne ne vous a annoncé l'envoi de ce document.

Si vous ouvriez l'archive et lanciez le fichier qu'elle contient, un script installerait un rançongiciel : il chiffre tous vos fichiers (y compris les disques partagés et le cloud) et exige une rançon pour les rendre.

**Bon réflexe :** n'ouvrez jamais une archive que vous n'attendiez pas, et faites des sauvegardes régulières de vos fichiers importants.`,
    en: `**Dangerous**: ransomware.

- The address \`scanner@docs-scan-service.com\` comes from an unknown external domain: a photocopier of the training centre would send from \`@eduvaud.ch\`.
- The name "Bulletin_notes_1er_semestre" (grade report) is bait: it plays on your curiosity (who wouldn't want to see the grades?).
- The attachment \`Scan_2026-11-26.zip\` is a password-protected archive (\`2611\`): the antivirus cannot scan its content. That is exactly why attackers do it.
- Nobody told you this document would be sent.

If you opened the archive and ran the file inside, a script would install ransomware: it encrypts all your files (including shared drives and the cloud) and demands a ransom to give them back.

**Good habit:** never open an archive you were not expecting, and make regular backups of your important files.`,
    de: `**Gefährlich**: Erpressungstrojaner (*Ransomware*).

- Die Adresse \`scanner@docs-scan-service.com\` stammt von einer unbekannten externen Domain: Ein Kopiergerät des Weiterbildungszentrums würde von \`@eduvaud.ch\` aus senden.
- Der Name «Bulletin_notes_1er_semestre» (Notenzeugnis) ist ein Köder: Er spielt mit Ihrer Neugier (wer möchte die Noten nicht sehen?).
- Der Anhang \`Scan_2026-11-26.zip\` ist ein passwortgeschütztes Archiv (\`2611\`): Das Antivirenprogramm kann seinen Inhalt nicht prüfen. Genau deshalb machen Angreifer das.
- Niemand hat Ihnen angekündigt, dass dieses Dokument geschickt wird.

Wenn Sie das Archiv öffnen und die Datei darin starten würden, würde ein Skript eine Ransomware installieren: Sie verschlüsselt alle Ihre Dateien (auch auf geteilten Laufwerken und in der Cloud) und verlangt ein Lösegeld, um sie wieder freizugeben.

**Richtiges Verhalten:** Öffnen Sie nie ein Archiv, das Sie nicht erwartet haben, und machen Sie regelmässig Sicherungskopien Ihrer wichtigen Dateien.`,
    it: `**Pericoloso**: ransomware.

- L'indirizzo \`scanner@docs-scan-service.com\` proviene da un dominio esterno sconosciuto: una fotocopiatrice del centro di formazione invierebbe da \`@eduvaud.ch\`.
- Il nome «Bulletin_notes_1er_semestre» (foglio dei voti) è un'esca: gioca sulla Sua curiosità (chi non vorrebbe vedere i voti?).
- L'allegato \`Scan_2026-11-26.zip\` è un archivio protetto da password (\`2611\`): l'antivirus non può analizzarne il contenuto. È proprio per questo che i pirati lo fanno.
- Nessuno Le ha annunciato l'invio di questo documento.

Se aprisse l'archivio e avviasse il file che contiene, uno script installerebbe un ransomware: cifra tutti i Suoi file (anche quelli sui dischi condivisi e nel cloud) e chiede un riscatto per restituirli.

**Buona abitudine:** non apra mai un archivio che non aspettava e faccia regolarmente delle copie di sicurezza dei Suoi file importanti.`,
  },
};
