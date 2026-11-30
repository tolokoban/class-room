import FR from "./translation.fr";

const IT: typeof FR = {
  cipherText: "Testo cifrato",
  close: "Chiudi",
  compute: "Continua",
  distancesTitle: "Distanze e divisori (da 2 a 20)",
  columnDistance: "Distanza",
  columnDivisors: "Divisori",
  divisorsTooltip: "Divisori: $1",
  divisorsTitle: "Numero di distanze divisibili per ogni lunghezza",
  enough: "Bravo! Questi gruppi bastano per indovinare la lunghezza della chiave.",
  errorAlreadySelected: "Il gruppo $1 è già evidenziato.",
  errorTooLong: "Un gruppo non può superare $1 lettere.",
  errorTooShort: "Un gruppo deve avere almeno $1 lettere.",
  errorUnique:
    "Il gruppo $1 compare una sola volta nel testo cifrato: non ci insegna nulla. Servono almeno due occorrenze per misurare una distanza.",
  groupOccurrences: "$1 occorrenze",
  hint: "Indizio: il gruppo $1 compare $2 volte nel testo cifrato.",
  hintButton: "Dammi un indizio",
  keyLengthLabel: "Secondo questa tabella, quante lettere ha la chiave?",
  keyLetterFor: "Lettera n°$1 della chiave",
  loading: "Caricamento…",
  more: "Altro...",
  mostFrequent: "Lettera più frequente:",
  next: "Passo successivo",
  noDivisor: "nessuno",
  noDivisorExplanation:
    "Queste distanze non hanno alcun divisore comune tra 2 e 20: alcune di queste ripetizioni sono probabilmente dovute al caso. Prova piuttosto un altro gruppo.",
  noHint: "Spiacente, nessun gruppo di $1 lettere compare almeno $2 volte in questo testo.",
  notEnough:
    "Questi gruppi non bastano ancora per indovinare la lunghezza della chiave. Evidenzia un altro gruppo, oppure togli quelli che forse si ripetono per caso.",
  pickEnd: "Prima lettera scelta. Ora clicca sull'ultima lettera del gruppo.",
  previous: "Passo precedente",
  removeGroup: "Togli questo gruppo",
  restart: "Ricomincia",
  restartConfirm:
    "Vuoi davvero cancellare tutto e ricominciare con un nuovo testo e una nuova chiave?",
  source: "Fonte del testo:",
  step: "Passo $1 di 3: $2",
  step1:
    "Il cifrario di Vigenère sposta ogni lettera del testo di un numero di posizioni dato da una lettera della chiave, e la chiave viene ripetuta lungo tutto il testo. Quando uno stesso gruppo di lettere in chiaro cade due volte sotto la stessa parte della chiave, dà due volte lo stesso gruppo cifrato.",
  step1Hint:
    "Attenzione: brevi ripetizioni possono capitare per caso. Un gruppo più lungo, o che ritorna più spesso, è un indizio più sicuro.",
  step1How:
    "Cerca nel testo cifrato dei gruppi di almeno tre lettere consecutive che si ripetono. Scegli un colore qui sotto, poi clicca sulla prima e sull'ultima lettera del gruppo (con il mouse puoi anche trascinare). Tutte le altre occorrenze del gruppo prendono lo stesso colore.",
  step1Title: "Trovare le ripetizioni",
  step2:
    "Se un gruppo si ripete perché lo stesso testo in chiaro è caduto sotto la stessa parte della chiave, allora la distanza tra le sue due occorrenze è un multiplo della lunghezza della chiave.",
  step2How:
    "Per ogni gruppo, contiamo il numero di lettere dall'inizio di un'occorrenza all'inizio della successiva, poi cerchiamo i divisori di ciascuna di queste distanze. Questo ci dà un indizio sulla lunghezza della chiave.",
  step2Hint:
    "La lunghezza della chiave divide tutte le distanze, o quasi tutte (alcune ripetizioni sono dovute al caso). Ma attenzione: quando una lunghezza divide una distanza, anche i suoi divisori la dividono.",
  step2Title: "Misurare le distanze",
  step3:
    "Con una **chiave di $1 lettere**, dividiamo il testo cifrato in $2 sequenze: la lettera n°1 della chiave ha cifrato le lettere 1, $3, $4…, la lettera n°2 ha cifrato le lettere 2, $5, $6…, e così via. Tutte le lettere di una stessa sequenza sono state spostate allo stesso modo: ogni sequenza è un semplice cifrario di Cesare.",
  step3How:
    "In francese, la lettera più frequente è la E. Per ogni sequenza, trova la lettera della chiave che trasforma una E nella lettera più frequente della sequenza (la lettera A sposta di 0 posizioni, B di 1 posizione, C di 2 posizioni…). Il testo decifrato appare a poco a poco nella colonna di sinistra.",
  step3Title: "Trovare la chiave",
  streamHelp:
    "Tutte le lettere di questa sequenza sono state spostate dello stesso numero di posizioni. Poiché la E è di gran lunga la lettera più frequente in francese, la lettera più frequente della sequenza è molto probabilmente una E cifrata: la distanza tra le due dà la lettera della chiave. Se il risultato non sembra francese, prova ad associare la seconda o la terza lettera della lista a una A, una S o una I, anch'esse molto frequenti.",
  streamTitle: "Frequenze delle lettere della sequenza n°$1",
  success: "Bravo! Hai violato il cifrario di Vigenère. La chiave era $1.",
  title: "Violare il cifrario di Vigenère",
  encrypt: "Cifra",
  intro:
    "Prima di violare un cifrario di Vigenère, vediamo come si cifra un messaggio. A sinistra, la favola «Le Corbeau et le Renard» (Il corvo e la volpe) di La Fontaine, ispirata a Esopo, scritta in maiuscolo, senza spazi né punteggiatura.",
  introContinue: "Continua",
  introDone:
    "Il testo è ora cifrato con la chiave **$1**. Nota che una stessa lettera in chiaro può diventare lettere cifrate diverse a seconda della sua posizione: è questo che rende questo cifrario molto più difficile da violare di un semplice cifrario di Cesare.",
  introKey:
    "Il cifrario di Vigenère usa una chiave: ogni lettera della chiave indica di quante posizioni spostare alcune lettere del testo. Scegli una chiave di 3 lettere (dalla A alla Z).",
  introKeyLabel: "Chiave:",
  introShift:
    "Con A = 0, B = 1, C = 2…, la lettera $1 corrisponde a uno spostamento di $2 posizioni: ogni lettera evidenziata avanza di $3 posizioni nell'alfabeto (dopo la Z, si ricomincia dalla A).",
  introShifting: "Spostamento: $1 / $2",
  introStream:
    "Ora applichiamo un cifrario di Cesare a una lettera ogni tre: le lettere evidenziate a sinistra (n°$1, n°$2, n°$3…) saranno tutte spostate con la lettera n°$4 della chiave: **$5**.",
  introTitle: "Introduzione: cifrare con Vigenère",
  introYourTurn: "Ora tocca a te!",
  introYourTurnHow:
    "Riceverai un testo cifrato allo stesso modo, ma con una chiave sconosciuta, di cui non conosci nemmeno la lunghezza. Sta a te trovarla!",
  start: "Inizia",
  searchCount: "$1 risultato/i",
  searchPlaceholder: "Cerca lettere nel testo cifrato…",
};

export default IT;
