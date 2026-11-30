import FR from "./translation.fr";

const DE: typeof FR = {
  cipherText: "Verschlüsselter Text",
  close: "Schliessen",
  compute: "Weiter",
  distancesTitle: "Abstände und Teiler (von 2 bis 20)",
  columnDistance: "Abstand",
  columnDivisors: "Teiler",
  divisorsTooltip: "Teiler: $1",
  divisorsTitle: "Anzahl der Abstände, die durch jede Länge teilbar sind",
  enough: "Bravo! Diese Gruppen reichen aus, um die Länge des Schlüssels zu erraten.",
  errorAlreadySelected: "Die Gruppe $1 ist bereits markiert.",
  errorTooLong: "Eine Gruppe darf höchstens $1 Buchstaben haben.",
  errorTooShort: "Eine Gruppe muss mindestens $1 Buchstaben haben.",
  errorUnique:
    "Die Gruppe $1 kommt im verschlüsselten Text nur einmal vor: Sie verrät uns nichts. Um einen Abstand zu messen, braucht es mindestens zwei Vorkommen.",
  groupOccurrences: "$1 Vorkommen",
  hint: "Hinweis: Die Gruppe $1 kommt $2-mal im verschlüsselten Text vor.",
  hintButton: "Gib mir einen Hinweis",
  keyLengthLabel: "Wie viele Buchstaben hat der Schlüssel laut dieser Tabelle?",
  keyLetterFor: "Buchstabe Nr. $1 des Schlüssels",
  loading: "Wird geladen…",
  more: "Mehr...",
  mostFrequent: "Häufigster Buchstabe:",
  next: "Nächster Schritt",
  noDivisor: "keine",
  noDivisorExplanation:
    "Diese Abstände haben keinen gemeinsamen Teiler zwischen 2 und 20: Einige dieser Wiederholungen sind wohl zufällig. Versuche es lieber mit einer anderen Gruppe.",
  noHint: "Leider kommt in diesem Text keine Gruppe aus $1 Buchstaben mindestens $2-mal vor.",
  notEnough:
    "Diese Gruppen reichen noch nicht aus, um die Länge des Schlüssels zu erraten. Markiere eine weitere Gruppe oder entferne diejenigen, die sich vielleicht zufällig wiederholen.",
  pickEnd: "Erster Buchstabe gewählt. Klicke jetzt auf den letzten Buchstaben der Gruppe.",
  previous: "Vorheriger Schritt",
  removeGroup: "Diese Gruppe entfernen",
  restart: "Neu beginnen",
  restartConfirm:
    "Willst du wirklich alles löschen und mit einem neuen Text und einem neuen Schlüssel neu beginnen?",
  source: "Quelle des Textes:",
  step: "Schritt $1 von 3: $2",
  step1:
    "Die Vigenère-Verschlüsselung verschiebt jeden Buchstaben des Textes um eine Anzahl Stellen, die durch einen Buchstaben des Schlüssels gegeben ist, und der Schlüssel wird über den ganzen Text wiederholt. Wenn dieselbe Gruppe von Klartextbuchstaben zweimal unter denselben Teil des Schlüssels fällt, ergibt sie zweimal dieselbe verschlüsselte Gruppe.",
  step1Hint:
    "Achtung: Kurze Wiederholungen können zufällig entstehen. Eine längere Gruppe oder eine, die häufiger vorkommt, ist ein sichereres Indiz.",
  step1How:
    "Suche im verschlüsselten Text Gruppen von mindestens drei aufeinanderfolgenden Buchstaben, die sich wiederholen. Wähle unten eine Farbe und klicke dann auf den ersten und den letzten Buchstaben der Gruppe (mit der Maus kannst du auch ziehen). Alle anderen Vorkommen der Gruppe erhalten dieselbe Farbe.",
  step1Title: "Wiederholungen finden",
  step2:
    "Wenn sich eine Gruppe wiederholt, weil derselbe Klartext unter denselben Teil des Schlüssels gefallen ist, dann ist der Abstand zwischen ihren beiden Vorkommen ein Vielfaches der Schlüssellänge.",
  step2How:
    "Für jede Gruppe zählen wir die Anzahl Buchstaben vom Anfang eines Vorkommens bis zum Anfang des nächsten, dann suchen wir die Teiler jedes dieser Abstände. Das gibt uns einen Hinweis auf die Länge des Schlüssels.",
  step2Hint:
    "Die Länge des Schlüssels teilt alle Abstände oder fast alle (manche Wiederholungen sind zufällig). Aber Achtung: Wenn eine Länge einen Abstand teilt, dann teilen ihn auch ihre eigenen Teiler.",
  step2Title: "Abstände messen",
  step3:
    "Mit einem **Schlüssel aus $1 Buchstaben** teilen wir den verschlüsselten Text in $2 Folgen auf: Buchstabe Nr. 1 des Schlüssels hat die Buchstaben 1, $3, $4… verschlüsselt, Buchstabe Nr. 2 die Buchstaben 2, $5, $6… und so weiter. Alle Buchstaben einer Folge wurden gleich verschoben: Jede Folge ist eine einfache Caesar-Verschlüsselung.",
  step3How:
    "Im Französischen ist E der häufigste Buchstabe. Finde für jede Folge den Buchstaben des Schlüssels, der ein E in den häufigsten Buchstaben der Folge verwandelt (der Buchstabe A verschiebt um 0 Stellen, B um 1 Stelle, C um 2 Stellen…). Der entschlüsselte Text erscheint nach und nach in der linken Spalte.",
  step3Title: "Den Schlüssel finden",
  streamHelp:
    "Alle Buchstaben dieser Folge wurden um gleich viele Stellen verschoben. Da E im Französischen der mit Abstand häufigste Buchstabe ist, ist der häufigste Buchstabe der Folge sehr wahrscheinlich ein verschlüsseltes E: Der Abstand zwischen beiden ergibt den Buchstaben des Schlüssels. Wenn das Ergebnis nicht nach Französisch aussieht, versuche, den zweiten oder dritten Buchstaben der Liste einem A, S oder I zuzuordnen, die ebenfalls sehr häufig sind.",
  streamTitle: "Häufigkeiten der Buchstaben der Folge Nr. $1",
  success: "Bravo! Du hast die Vigenère-Verschlüsselung geknackt. Der Schlüssel war $1.",
  title: "Die Vigenère-Verschlüsselung knacken",
  encrypt: "Verschlüsseln",
  intro:
    "Bevor wir eine Vigenère-Verschlüsselung knacken, sehen wir uns an, wie eine Nachricht verschlüsselt wird. Links steht die Fabel «Le Corbeau et le Renard» (Der Rabe und der Fuchs) von La Fontaine, nach Äsop, in Grossbuchstaben, ohne Leerzeichen und ohne Satzzeichen.",
  introContinue: "Weiter",
  introDone:
    "Der Text ist jetzt mit dem Schlüssel **$1** verschlüsselt. Beachte, dass derselbe Klartextbuchstabe je nach seiner Position zu verschiedenen Buchstaben werden kann: Deshalb ist diese Verschlüsselung viel schwerer zu knacken als eine einfache Caesar-Verschlüsselung.",
  introKey:
    "Die Vigenère-Verschlüsselung verwendet einen Schlüssel: Jeder Buchstabe des Schlüssels gibt an, um wie viele Stellen bestimmte Buchstaben des Textes verschoben werden. Wähle einen Schlüssel aus 3 Buchstaben (von A bis Z).",
  introKeyLabel: "Schlüssel:",
  introShift:
    "Mit A = 0, B = 1, C = 2… entspricht der Buchstabe $1 einer Verschiebung um $2 Stellen: Jeder markierte Buchstabe rückt im Alphabet um $3 Stellen vor (nach Z geht es wieder bei A los).",
  introShifting: "Verschiebung: $1 / $2",
  introStream:
    "Jetzt wenden wir eine Caesar-Verschlüsselung auf jeden dritten Buchstaben an: Die links markierten Buchstaben (Nr. $1, Nr. $2, Nr. $3…) werden alle mit dem Buchstaben Nr. $4 des Schlüssels verschoben: **$5**.",
  introTitle: "Einführung: Verschlüsseln mit Vigenère",
  introYourTurn: "Jetzt bist du dran!",
  introYourTurnHow:
    "Du erhältst einen Text, der auf die gleiche Weise verschlüsselt wurde, aber mit einem unbekannten Schlüssel, dessen Länge du nicht einmal kennst. Finde ihn!",
  start: "Beginnen",
  searchCount: "$1 Treffer",
  searchPlaceholder: "Buchstaben im verschlüsselten Text suchen…",
};

export default DE;
