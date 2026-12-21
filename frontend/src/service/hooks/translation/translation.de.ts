import FR from "./translation.fr";

const DE: typeof FR = {
  // Generic errors (frontend/src/service/calls/service.ts)
  all1: "Unerwartetes Antwortformat.",

  // user/login
  all10101: "Ungültige Daten.",
  all10102: "Unbekannter Benutzername oder falsches Passwort.",

  // class/add
  all20101: "Ungültige Eingabe.",
  all20102: "Dieser Code wird bereits von einer anderen Klasse verwendet.",
  all20103: "Datenbankfehler beim Erstellen der Klasse.",
  all20401: "Ungültige Eingabe.",
  all20402: "Diese Klasse existiert nicht.",
  all20403: "Sie sind nicht der Eigentümer dieser Klasse.",
  all20404: "Datenbankfehler beim Löschen der Klasse.",
  all20501: "Ungültige Eingabe.",
  all20502: "Diese Klasse existiert nicht.",
  all20503: "Sie sind nicht der Eigentümer dieser Klasse.",
  all20504: "Datenbankfehler bei der Bildschirmfreigabe.",
  all20601: "Ungültige Eingabe.",
  all20602: "Diese Klasse existiert nicht.",

  // activity/result-set
  all30101: "Ungültige Eingabe.",
  all30102: "Diese Klasse existiert nicht.",
  all30103: "Dieser Spitzname wird bereits auf einem anderen Computer verwendet.",
  all30104: "Datenbankfehler beim Speichern des Ergebnisses.",

  // activity/result-all
  all30201: "Ungültige Eingabe.",
  all30202: "Diese Klasse existiert nicht.",
  all30203: "Sie sind nicht der Eigentümer dieser Klasse.",

  // activity/clear
  all30301: "Ungültige Eingabe.",
  all30302: "Diese Klasse existiert nicht.",
  all30303: "Sie sind nicht der Eigentümer dieser Klasse.",
  all30304: "Datenbankfehler beim Löschen der Ergebnisse.",

  // activity/current
  all30401: "Ungültige Eingabe.",
  all30402: "Diese Klasse existiert nicht.",

  // activity/current-set
  all30501: "Ungültige Eingabe.",
  all30502: "Diese Klasse existiert nicht.",
  all30503: "Sie sind nicht der Eigentümer dieser Klasse.",
  all30504: "Datenbankfehler beim Festlegen der aktuellen Aktivität.",

  // activity/result-get
  all30601: "Ungültige Eingabe.",
  all30602: "Diese Klasse existiert nicht.",
  all30603: "Dieser Spitzname wird bereits auf einem anderen Computer verwendet.",
  all30604: "Datenbankfehler beim Lesen des Ergebnisses.",

  // activity/tree-get
  all30701: "Ungültige Eingabe.",
  all30702: "Diese Klasse existiert nicht.",
  all30703: "Sie sind nicht der Eigentümer dieser Klasse.",

  // activity/tree-set
  all30801: "Ungültige Eingabe.",
  all30802: "Diese Klasse existiert nicht.",
  all30803: "Sie sind nicht der Eigentümer dieser Klasse.",
  all30804: "Datenbankfehler beim Speichern der geöffneten Ordner.",

  // room/enter
  all40101: "Ungültige Daten.",
  all40102: "Diese Klasse existiert nicht.",
  all40103: "Datenbankfehler beim Betreten der Klasse.",

  // room/students
  all40201: "Ungültige Daten.",
  all40202: "Diese Klasse existiert nicht.",
  all40203: "Sie sind nicht der Eigentümer dieser Klasse.",

  // HTTP-Fehler
  all413: "Die Datei ist zu groß für den Server.",

  // file/delete
  all50301: "Ungültige Daten.",
  all50302: "Diese Datei existiert nicht.",
  all50303: "Sie sind nicht der Eigentümer dieser Datei.",
  all50304: "Datenbankfehler beim Löschen der Datei.",

  // file/notes-get
  all50601: "Ungültige Daten.",
  all50602: "Diese Klasse existiert nicht.",
  all50603: "Sie sind nicht der Eigentümer dieser Klasse.",

  // file/notes-set
  all50701: "Ungültige Daten.",
  all50702: "Diese Klasse existiert nicht.",
  all50703: "Sie sind nicht der Eigentümer dieser Klasse.",
  all50704: "Datenbankfehler beim Speichern der Notizen.",

  // file/upload-init
  all50801: "Ungültige Daten.",
  all50802: "Dieser Ordner existiert nicht.",
  all50803: "Diese Datei existiert nicht.",
  all50804: "Sie sind nicht der Eigentümer dieses Ordners.",
  all50805:
    "Eine Datei oder ein Ordner mit diesem Namen existiert bereits in diesem Ordner. Um eine Datei zu ersetzen, verwenden Sie die Schaltfläche „Ersetzen“.",
  all50807: "Die neue Datei muss denselben Typ haben wie die ersetzte.",
  all50808: "Die Datei ist zu groß (höchstens 100 MB).",
  all50809:
    "Nicht genügend Speicherplatz auf dem Server, oder die Datei kann nicht gespeichert werden.",
  all50810: "Datenbankfehler beim Hochladen der Datei.",

  // file/upload-chunk
  all50901: "Ungültige Daten.",
  all50902: "Dieser Upload existiert nicht (oder ist abgelaufen).",
  all50903: "Ungültiger Dateiteil.",
  all50904: "Die Datei kann nicht auf dem Server gespeichert werden.",

  // file/upload-complete
  all51001: "Ungültige Daten.",
  all51002: "Dieser Upload existiert nicht (oder ist abgelaufen).",
  all51003: "Einige Teile der Datei fehlen.",
  all51004: "Eine Datei oder ein Ordner mit diesem Namen existiert bereits in diesem Ordner.",
  all51005: "Die Datei kann nicht auf dem Server gespeichert werden.",
  all51006: "Datenbankfehler beim Speichern der Datei.",

  // file/folder-create
  all51201: "Ungültige Daten.",
  all51202: "Der übergeordnete Ordner existiert nicht.",
  all51203: "Sie sind nicht der Eigentümer des übergeordneten Ordners.",
  all51204: "Hier gibt es bereits eine Datei oder einen Ordner mit diesem Namen.",
  all51205: "Datenbankfehler beim Erstellen des Ordners.",

  // file/folder-update
  all51301: "Ungültige Daten.",
  all51302: "Dieser Ordner existiert nicht.",
  all51303: "Sie sind nicht der Eigentümer dieses Ordners.",
  all51304: "Hier gibt es bereits eine Datei oder einen Ordner mit diesem Namen.",
  all51305:
    "Ein Ordner kann nicht in sich selbst oder in einen seiner Unterordner verschoben werden.",
  all51306: "Datenbankfehler beim Ändern des Ordners.",

  // file/folder-delete
  all51401: "Ungültige Daten.",
  all51402: "Dieser Ordner existiert nicht.",
  all51403: "Sie sind nicht der Eigentümer dieses Ordners.",
  all51404: "Datenbankfehler beim Löschen des Ordners.",

  // file/folder-assign
  all51501: "Ungültige Daten.",
  all51502: "Dieser Ordner oder eine dieser Klassen existiert nicht.",
  all51503: "Sie sind nicht der Eigentümer dieses Ordners oder einer dieser Klassen.",
  all51504: "Datenbankfehler beim Zuweisen des Ordners.",

  // file/update
  all51601: "Ungültige Daten.",
  all51602: "Diese Datei oder dieser Ordner existiert nicht.",
  all51603: "Sie sind nicht der Eigentümer dieser Datei oder dieses Ordners.",
  all51604: "Hier gibt es bereits eine Datei oder einen Ordner mit diesem Namen.",
  all51605: "Fehler beim Ändern der Datei.",

  // file/classroom-tree
  all51701: "Ungültige Daten.",
  all51702: "Diese Klasse existiert nicht.",
  all51703: "Sie haben keinen Zugriff auf die Dateien dieser Klasse.",

  // file/version
  all51801: "Ungültige Daten.",
  all51802: "Diese Klasse existiert nicht.",
  all51803: "Sie haben keinen Zugriff auf diese Dateien.",
  // room/enter, room/check, room/seats, room/kick, class/update, written/*
  all20301: "Ungültige Daten.",
  all20302: "Diese Klasse existiert nicht.",
  all20303: "Sie sind nicht der Besitzer dieser Klasse.",
  all20304: "Dieser Code wird bereits von einer anderen Klasse verwendet.",
  all20305: "Datenbankfehler.",
  all40104: "Dieser Spitzname wird bereits von einem anderen Schüler der Klasse verwendet.",
  all40105: "Die Klasse ist voll: Fragen Sie Ihre Lehrkraft.",
  all40301: "Ungültige Daten.",
  all40302: "Diese Klasse existiert nicht.",
  all40401: "Ungültige Daten.",
  all40402: "Diese Klasse existiert nicht.",
  all40403: "Sie sind nicht der Besitzer dieser Klasse.",
  all40501: "Ungültige Daten.",
  all40502: "Diese Klasse existiert nicht.",
  all40503: "Sie sind nicht der Besitzer dieser Klasse.",
  all40504: "Datenbankfehler.",
  all60201: "Ungültige Daten.",
  all60202: "Sie haben bereits eine schriftliche Arbeit mit diesem Namen.",
  all60203: "Datenbankfehler.",
  all60301: "Ungültige Daten.",
  all60302: "Diese schriftliche Arbeit existiert nicht.",
  all60303: "Sie sind nicht der Besitzer dieser schriftlichen Arbeit.",
  all60304: "Sie haben bereits eine schriftliche Arbeit mit diesem Namen.",
  all60305: "Datenbankfehler.",
  all60401: "Ungültige Daten.",
  all60402: "Diese schriftliche Arbeit existiert nicht.",
  all60403: "Sie sind nicht der Besitzer dieser schriftlichen Arbeit.",
  all60404: "Datenbankfehler.",
  all60501: "Ungültige Daten.",
  all60502: "Diese Klasse existiert nicht.",
  all60503: "Sie sind nicht der Besitzer dieser Klasse.",
  all60504: "Diese schriftliche Arbeit existiert nicht.",
  all60505: "Sie sind nicht der Besitzer dieser schriftlichen Arbeit.",
  all60506: "Diese schriftliche Arbeit ist dieser Klasse bereits zugewiesen.",
  all60507: "Datenbankfehler.",
  all60601: "Ungültige Daten.",
  all60602: "Diese Klasse existiert nicht.",
  all60603: "Sie sind nicht der Besitzer dieser Klasse.",
  all60604: "Diese schriftliche Arbeit existiert nicht.",
  all60605: "Sie sind nicht der Besitzer dieser schriftlichen Arbeit.",
  all60606: "Diese schriftliche Arbeit ist dieser Klasse nicht zugewiesen.",
  all60607: "Datenbankfehler.",
  all60701: "Ungültige Daten.",
  all60702: "Diese Klasse existiert nicht.",
  all60703: "Sie sind nicht der Besitzer dieser Klasse.",
  all60801: "Ungültige Daten.",
  all60802: "Diese Klasse existiert nicht.",
  all60803: "Sie sind nicht der Besitzer dieser Klasse.",
  all60804: "Diese schriftliche Arbeit existiert nicht.",
  all60805: "Sie sind nicht der Besitzer dieser schriftlichen Arbeit.",
  all60806: "Diese schriftliche Arbeit ist dieser Klasse nicht zugewiesen.",
  all60807: "Diese Aktion ist im aktuellen Zustand des Timers nicht möglich.",
  all60808: "Datenbankfehler.",
  all60901: "Ungültige Daten.",
  all60902: "Diese Klasse existiert nicht.",
  all60903: "Sie sind nicht der Besitzer dieser Klasse.",
  all60904: "Diese schriftliche Arbeit existiert nicht.",
  all60905: "Sie sind nicht der Besitzer dieser schriftlichen Arbeit.",
  all60906: "Diese schriftliche Arbeit ist dieser Klasse nicht zugewiesen.",
  all61001: "Ungültige Daten.",
  all61002: "Diese Klasse existiert nicht.",
  all61003: "Sie sind nicht der Besitzer dieser Klasse.",
  all61004: "Diese schriftliche Arbeit existiert nicht.",
  all61005: "Sie sind nicht der Besitzer dieser schriftlichen Arbeit.",
  all61006: "Diese schriftliche Arbeit ist dieser Klasse nicht zugewiesen.",
  all61007: "Datenbankfehler.",
  all61301: "Ungültige Daten.",
  all61302: "Diese Klasse existiert nicht.",
  all61303: "Diese schriftliche Arbeit ist in dieser Klasse nicht verfügbar.",
  all61304: "Diese schriftliche Arbeit ist nicht die aktuelle Aktivität.",
  all61401: "Ungültige Daten.",
  all61402: "Diese Klasse existiert nicht.",
  all61403: "Diese schriftliche Arbeit ist in dieser Klasse nicht verfügbar.",
  all61404: "Sie sind nicht mehr mit dieser Klasse verbunden.",
  all61405: "Die Übung hat noch nicht begonnen.",
  all61406: "Die Dateien dieser Übung sind abgelaufen.",
  all61407: "Diese Datei wird nicht erwartet.",
  all61408: "Die Datei ist zu groß (oder leer).",
  all61409: "Dieser Dateityp wird nicht akzeptiert.",
  all61410: "Nicht genug Platz auf dem Server, oder die Datei kann nicht gespeichert werden.",
  all61411: "Datenbankfehler.",
  all61501: "Ungültige Daten.",
  all61502: "Dieser Upload existiert nicht oder wurde abgebrochen.",
  all61503: "Ungültiger Dateiteil.",
  all61504: "Die Datei kann nicht auf dem Server gespeichert werden.",
  all61601: "Ungültige Daten.",
  all61602: "Dieser Upload existiert nicht oder wurde abgebrochen.",
  all61603: "Die Datei wurde nicht vollständig gesendet.",
  all61604: "Dieser Dateityp wird nicht akzeptiert.",
  all61605: "Die Datei kann nicht auf dem Server gespeichert werden.",
  all61606: "Datenbankfehler.",
  all61701: "Ungültige Daten.",
  all61702: "Diese Klasse existiert nicht.",
  all61703: "Diese schriftliche Arbeit ist in dieser Klasse nicht verfügbar.",
  all61704: "Sie sind nicht mehr mit dieser Klasse verbunden.",
  all61705: "Datenbankfehler.",
  all61801: "Ungültige Daten.",
  all61802: "Diese Klasse existiert nicht.",
  all61803: "Sie sind nicht der Besitzer dieser Klasse.",
  all61804:
    "Die Liste der schriftlichen Arbeiten dieser Klasse hat sich geändert. Bitte versuchen Sie es erneut.",
  all61805: "Datenbankfehler.",
  all61901: "Ungültige Daten.",
  all61902: "Diese schriftliche Arbeit existiert nicht.",
  all61903: "Sie sind nicht der Besitzer dieser schriftlichen Arbeit.",
  all61904:
    "Es sind bereits 20 Dateien angehängt: Löschen Sie eine, bevor Sie eine weitere hinzufügen.",
  all61905: "Die Datei ist zu groß (maximal 100 MB) oder leer.",
  all61906:
    "Nicht genug Speicherplatz auf dem Server, oder die Datei kann nicht gespeichert werden.",
  all61907: "Datenbankfehler.",
  all62001: "Ungültige Daten.",
  all62002: "Dieser Upload existiert nicht oder wurde abgebrochen.",
  all62003: "Ungültiger Dateiteil.",
  all62004: "Die Datei kann nicht auf dem Server gespeichert werden.",
  all62101: "Ungültige Daten.",
  all62102: "Dieser Upload existiert nicht oder wurde abgebrochen.",
  all62103: "Die Datei wurde nicht vollständig gesendet.",
  all62104: "Die Datei kann nicht auf dem Server gespeichert werden.",
  all62105: "Datenbankfehler.",
  all62201: "Ungültige Daten.",
  all62202: "Diese angehängte Datei existiert nicht.",
  all62203: "Sie sind nicht der Besitzer dieser angehängten Datei.",
  all62204: "Datenbankfehler.",

  // access/add
  all70101: "Ungültige Daten.",
  all70102: "Datenbankfehler beim Erstellen des temporären Zugangs.",

  // access/delete
  all70301: "Ungültige Daten.",
  all70302: "Dieser temporäre Zugang existiert nicht.",
  all70303: "Sie sind nicht der Eigentümer dieses temporären Zugangs.",
  all70304: "Datenbankfehler beim Löschen des temporären Zugangs.",

  // access/extend
  all70401: "Ungültige Daten.",
  all70402: "Dieser temporäre Zugang existiert nicht.",
  all70403: "Sie sind nicht der Eigentümer dieses temporären Zugangs.",
  all70404: "Datenbankfehler beim Verlängern des temporären Zugangs.",

  // access/password
  all70701: "Ungültige Daten.",
  all70702: "Dieser temporäre Zugang existiert nicht.",
  all70703: "Sie sind nicht der Eigentümer dieses temporären Zugangs.",
  all70704: "Datenbankfehler beim Ändern des Passworts des temporären Zugangs.",

  // access/check
  all70501: "Ungültige Daten.",
  all70502: "Dieser temporäre Zugang existiert nicht.",
  all70503: "Dieser temporäre Zugang ist abgelaufen.",

  // access/open
  all70601: "Ungültige Daten.",
  all70602: "Dieser temporäre Zugang existiert nicht.",
  all70603: "Dieser temporäre Zugang ist abgelaufen.",
  all70604: "Falsches Passwort.",

  // presentation/add
  all80201: "Ungültige Daten.",
  all80202: "Dieser Ordner existiert nicht.",
  all80203: "Sie sind nicht der Eigentümer dieses Ordners.",
  all80204: "Datenbankfehler beim Erstellen der Präsentation.",

  // presentation/update
  all80301: "Ungültige Daten.",
  all80302: "Diese Präsentation oder dieser Ordner existiert nicht.",
  all80303: "Sie sind nicht der Eigentümer dieser Präsentation oder dieses Ordners.",
  all80304: "Datenbankfehler beim Ändern der Präsentation.",

  // presentation/delete
  all80401: "Ungültige Daten.",
  all80402: "Diese Präsentation existiert nicht.",
  all80403: "Sie sind nicht der Eigentümer dieser Präsentation.",
  all80404: "Datenbankfehler beim Löschen der Präsentation.",

  // presentation/folder-add
  all80501: "Ungültige Daten.",
  all80502: "Der übergeordnete Ordner existiert nicht.",
  all80503: "Sie sind nicht der Eigentümer des übergeordneten Ordners.",
  all80504: "Datenbankfehler beim Erstellen des Ordners.",

  // presentation/folder-update
  all80601: "Ungültige Daten.",
  all80602: "Dieser Ordner existiert nicht.",
  all80603: "Sie sind nicht der Eigentümer dieses Ordners.",
  all80604:
    "Ein Ordner kann nicht in sich selbst oder in einen seiner Unterordner verschoben werden.",
  all80605: "Datenbankfehler beim Ändern des Ordners.",

  // presentation/folder-delete
  all80701: "Ungültige Daten.",
  all80702: "Dieser Ordner existiert nicht.",
  all80703: "Sie sind nicht der Eigentümer dieses Ordners.",
  all80704: "Datenbankfehler beim Löschen des Ordners.",

  // presentation/slides
  all80801: "Ungültige Daten.",
  all80802: "Diese Präsentation existiert nicht.",
  all80803: "Sie sind nicht der Eigentümer dieser Präsentation.",

  // presentation/slides-set
  all80901: "Ungültige Daten.",
  all80902: "Diese Präsentation existiert nicht.",
  all80903: "Sie sind nicht der Eigentümer dieser Präsentation.",
  all80904: "Die Folien wurden in einem anderen Tab geändert.",
  all80905: "Datenbankfehler beim Speichern der Folien.",

  // presentation/image-add
  all81001: "Ungültige Daten.",
  all81002: "Diese Präsentation existiert nicht.",
  all81003: "Sie sind nicht der Eigentümer dieser Präsentation.",
  all81004: "Dieses Bild ist zu gross.",
  all81005: "Dieser Bildtyp wird nicht unterstützt.",
  all81006: "Das Bild kann nicht auf dem Server gespeichert werden.",
  all81007: "Datenbankfehler beim Hinzufügen des Bildes.",
  all81008: "Die Vorschau des Bildes ist ungültig.",
  all81201: "Ungültige Daten.",
  all81202: "Diese Präsentation existiert nicht.",
  all81203: "Sie sind nicht der Eigentümer dieser Präsentation.",
  all81301: "Ungültige Daten.",
  all81302: "Dieses Bild existiert nicht.",
  all81303: "Sie sind nicht der Eigentümer dieses Bildes.",
  all81304: "Dieses Bild ist zu gross.",
  all81305: "Dieser Bildtyp wird nicht unterstützt.",
  all81306: "Das Bild kann nicht auf dem Server gespeichert werden.",
  all81307: "Datenbankfehler beim Ersetzen des Bildes.",
  all81308: "Die Vorschau des Bildes ist ungültig.",
  all81401: "Ungültige Daten.",
  all81402: "Dieses Bild existiert nicht.",
  all81403: "Sie sind nicht der Eigentümer dieses Bildes.",
  all81404: "Dieses Bild wird von einer Folie oder von den Stilen verwendet.",
  all81405: "Datenbankfehler beim Löschen des Bildes.",

  // presentation/broadcast
  all81501: "Ungültige Daten.",
  all81502: "Dieses Klassenzimmer existiert nicht.",
  all81503: "In diesem Klassenzimmer wird keine Präsentation übertragen.",

  // presentation/duplicate
  all81601: "Ungültige Eingabe.",
  all81602: "Diese Präsentation existiert nicht.",
  all81603: "Sie sind nicht der Eigentümer dieser Präsentation.",
  all81604: "Dieser Ordner enthält bereits eine Präsentation mit diesem Namen.",
  all81605: "Die Bilder konnten auf dem Server nicht kopiert werden.",
  all81606: "Datenbankfehler beim Duplizieren der Präsentation.",
};

export default DE;
