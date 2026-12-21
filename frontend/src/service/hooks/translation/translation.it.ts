import FR from "./translation.fr";

const IT: typeof FR = {
  // Generic errors (frontend/src/service/calls/service.ts)
  all1: "Formato di risposta inatteso.",

  // user/login
  all10101: "Dati non validi.",
  all10102: "Nome utente sconosciuto o password errata.",

  // class/add
  all20101: "Dati non validi.",
  all20102: "Questo codice è già usato da un'altra classe.",
  all20103: "Errore del database durante la creazione della classe.",
  all20401: "Dati non validi.",
  all20402: "Questa classe non esiste.",
  all20403: "Non sei il proprietario di questa classe.",
  all20404: "Errore del database durante l'eliminazione della classe.",
  all20501: "Dati non validi.",
  all20502: "Questa classe non esiste.",
  all20503: "Non sei il proprietario di questa classe.",
  all20504: "Errore del database durante la condivisione dello schermo.",
  all20601: "Dati non validi.",
  all20602: "Questa classe non esiste.",

  // activity/result-set
  all30101: "Dati non validi.",
  all30102: "Questa classe non esiste.",
  all30103: "Questo pseudonimo è già usato su un altro computer.",
  all30104: "Errore del database durante il salvataggio del risultato.",

  // activity/result-all
  all30201: "Dati non validi.",
  all30202: "Questa classe non esiste.",
  all30203: "Non sei il proprietario di questa classe.",

  // activity/clear
  all30301: "Dati non validi.",
  all30302: "Questa classe non esiste.",
  all30303: "Non sei il proprietario di questa classe.",
  all30304: "Errore del database durante l'eliminazione dei risultati.",

  // activity/current
  all30401: "Dati non validi.",
  all30402: "Questa classe non esiste.",

  // activity/current-set
  all30501: "Dati non validi.",
  all30502: "Questa classe non esiste.",
  all30503: "Non sei il proprietario di questa classe.",
  all30504: "Errore del database durante la scelta dell'attività corrente.",

  // activity/result-get
  all30601: "Dati non validi.",
  all30602: "Questa classe non esiste.",
  all30603: "Questo pseudonimo è già usato su un altro computer.",
  all30604: "Errore del database durante la lettura del risultato.",

  // activity/tree-get
  all30701: "Dati non validi.",
  all30702: "Questa classe non esiste.",
  all30703: "Non sei il proprietario di questa classe.",

  // activity/tree-set
  all30801: "Dati non validi.",
  all30802: "Questa classe non esiste.",
  all30803: "Non sei il proprietario di questa classe.",
  all30804: "Errore del database durante il salvataggio delle cartelle aperte.",

  // room/enter
  all40101: "Dati non validi.",
  all40102: "Questa classe non esiste.",
  all40103: "Errore del database durante l'ingresso nella classe.",

  // room/students
  all40201: "Dati non validi.",
  all40202: "Questa classe non esiste.",
  all40203: "Non sei il proprietario di questa classe.",

  // Errori HTTP
  all413: "Il file è troppo grande per il server.",

  // file/delete
  all50301: "Dati non validi.",
  all50302: "Questo file non esiste.",
  all50303: "Non sei il proprietario di questo file.",
  all50304: "Errore del database durante l'eliminazione del file.",

  // file/notes-get
  all50601: "Dati non validi.",
  all50602: "Questa classe non esiste.",
  all50603: "Non sei il proprietario di questa classe.",

  // file/notes-set
  all50701: "Dati non validi.",
  all50702: "Questa classe non esiste.",
  all50703: "Non sei il proprietario di questa classe.",
  all50704: "Errore del database durante il salvataggio delle note.",

  // file/upload-init
  all50801: "Dati non validi.",
  all50802: "Questa cartella non esiste.",
  all50803: "Questo file non esiste.",
  all50804: "Non sei il proprietario di questa cartella.",
  all50805:
    "Un file o una cartella con questo nome esiste già in questa cartella. Per sostituire un file, usa il pulsante di sostituzione.",
  all50807: "Il nuovo file deve essere dello stesso tipo di quello che sostituisce.",
  all50808: "Il file è troppo grande (al massimo 100 MB).",
  all50809: "Spazio insufficiente sul server, o impossibile salvare il file.",
  all50810: "Errore del database durante l'invio del file.",

  // file/upload-chunk
  all50901: "Dati non validi.",
  all50902: "Questo invio di file non esiste (o è scaduto).",
  all50903: "Parte del file non valida.",
  all50904: "Impossibile salvare il file sul server.",

  // file/upload-complete
  all51001: "Dati non validi.",
  all51002: "Questo invio di file non esiste (o è scaduto).",
  all51003: "Mancano alcune parti del file.",
  all51004: "Un file o una cartella con questo nome esiste già in questa cartella.",
  all51005: "Impossibile salvare il file sul server.",
  all51006: "Errore del database durante il salvataggio del file.",

  // file/folder-create
  all51201: "Dati non validi.",
  all51202: "La cartella superiore non esiste.",
  all51203: "Non sei il proprietario della cartella superiore.",
  all51204: "Qui esiste già un file o una cartella con questo nome.",
  all51205: "Errore del database durante la creazione della cartella.",

  // file/folder-update
  all51301: "Dati non validi.",
  all51302: "Questa cartella non esiste.",
  all51303: "Non sei il proprietario di questa cartella.",
  all51304: "Qui esiste già un file o una cartella con questo nome.",
  all51305: "Una cartella non può essere spostata in sé stessa né in una delle sue sottocartelle.",
  all51306: "Errore del database durante la modifica della cartella.",

  // file/folder-delete
  all51401: "Dati non validi.",
  all51402: "Questa cartella non esiste.",
  all51403: "Non sei il proprietario di questa cartella.",
  all51404: "Errore del database durante l'eliminazione della cartella.",

  // file/folder-assign
  all51501: "Dati non validi.",
  all51502: "Questa cartella o una di queste classi non esiste.",
  all51503: "Non sei il proprietario di questa cartella o di una di queste classi.",
  all51504: "Errore del database durante l'assegnazione della cartella.",

  // file/update
  all51601: "Dati non validi.",
  all51602: "Questo file o questa cartella non esiste.",
  all51603: "Non sei il proprietario di questo file o di questa cartella.",
  all51604: "Qui esiste già un file o una cartella con questo nome.",
  all51605: "Errore durante la modifica del file.",

  // file/classroom-tree
  all51701: "Dati non validi.",
  all51702: "Questa classe non esiste.",
  all51703: "Non hai accesso ai file di questa classe.",

  // file/version
  all51801: "Dati non validi.",
  all51802: "Questa classe non esiste.",
  all51803: "Non hai accesso a questi file.",
  // room/enter, room/check, room/seats, room/kick, class/update, written/*
  all20301: "Dati non validi.",
  all20302: "Questa classe non esiste.",
  all20303: "Non sei il proprietario di questa classe.",
  all20304: "Questo codice è già usato da un'altra classe.",
  all20305: "Errore del database.",
  all40104: "Questo pseudonimo è già usato da un altro studente della classe.",
  all40105: "La classe è al completo: chiedi al tuo insegnante.",
  all40301: "Dati non validi.",
  all40302: "Questa classe non esiste.",
  all40401: "Dati non validi.",
  all40402: "Questa classe non esiste.",
  all40403: "Non sei il proprietario di questa classe.",
  all40501: "Dati non validi.",
  all40502: "Questa classe non esiste.",
  all40503: "Non sei il proprietario di questa classe.",
  all40504: "Errore del database.",
  all60201: "Dati non validi.",
  all60202: "Hai già una produzione scritta con questo nome.",
  all60203: "Errore del database.",
  all60301: "Dati non validi.",
  all60302: "Questa produzione scritta non esiste.",
  all60303: "Non sei il proprietario di questa produzione scritta.",
  all60304: "Hai già una produzione scritta con questo nome.",
  all60305: "Errore del database.",
  all60401: "Dati non validi.",
  all60402: "Questa produzione scritta non esiste.",
  all60403: "Non sei il proprietario di questa produzione scritta.",
  all60404: "Errore del database.",
  all60501: "Dati non validi.",
  all60502: "Questa classe non esiste.",
  all60503: "Non sei il proprietario di questa classe.",
  all60504: "Questa produzione scritta non esiste.",
  all60505: "Non sei il proprietario di questa produzione scritta.",
  all60506: "Questa produzione scritta è già assegnata a questa classe.",
  all60507: "Errore del database.",
  all60601: "Dati non validi.",
  all60602: "Questa classe non esiste.",
  all60603: "Non sei il proprietario di questa classe.",
  all60604: "Questa produzione scritta non esiste.",
  all60605: "Non sei il proprietario di questa produzione scritta.",
  all60606: "Questa produzione scritta non è assegnata a questa classe.",
  all60607: "Errore del database.",
  all60701: "Dati non validi.",
  all60702: "Questa classe non esiste.",
  all60703: "Non sei il proprietario di questa classe.",
  all60801: "Dati non validi.",
  all60802: "Questa classe non esiste.",
  all60803: "Non sei il proprietario di questa classe.",
  all60804: "Questa produzione scritta non esiste.",
  all60805: "Non sei il proprietario di questa produzione scritta.",
  all60806: "Questa produzione scritta non è assegnata a questa classe.",
  all60807: "Questa azione non è possibile nello stato attuale del timer.",
  all60808: "Errore del database.",
  all60901: "Dati non validi.",
  all60902: "Questa classe non esiste.",
  all60903: "Non sei il proprietario di questa classe.",
  all60904: "Questa produzione scritta non esiste.",
  all60905: "Non sei il proprietario di questa produzione scritta.",
  all60906: "Questa produzione scritta non è assegnata a questa classe.",
  all61001: "Dati non validi.",
  all61002: "Questa classe non esiste.",
  all61003: "Non sei il proprietario di questa classe.",
  all61004: "Questa produzione scritta non esiste.",
  all61005: "Non sei il proprietario di questa produzione scritta.",
  all61006: "Questa produzione scritta non è assegnata a questa classe.",
  all61007: "Errore del database.",
  all61301: "Dati non validi.",
  all61302: "Questa classe non esiste.",
  all61303: "Questa produzione scritta non è disponibile in questa classe.",
  all61304: "Questa produzione scritta non è l'attività in corso.",
  all61401: "Dati non validi.",
  all61402: "Questa classe non esiste.",
  all61403: "Questa produzione scritta non è disponibile in questa classe.",
  all61404: "Non sei più connesso a questa classe.",
  all61405: "L'esercizio non è ancora iniziato.",
  all61406: "I file di questo esercizio sono scaduti.",
  all61407: "Questo file non è previsto.",
  all61408: "Il file è troppo grande (o vuoto).",
  all61409: "Questo tipo di file non è accettato.",
  all61410: "Spazio insufficiente sul server, o impossibile salvare il file.",
  all61411: "Errore del database.",
  all61501: "Dati non validi.",
  all61502: "Questo caricamento non esiste o è stato annullato.",
  all61503: "Parte del file non valida.",
  all61504: "Impossibile salvare il file sul server.",
  all61601: "Dati non validi.",
  all61602: "Questo caricamento non esiste o è stato annullato.",
  all61603: "Il file non è stato inviato completamente.",
  all61604: "Questo tipo di file non è accettato.",
  all61605: "Impossibile salvare il file sul server.",
  all61606: "Errore del database.",
  all61701: "Dati non validi.",
  all61702: "Questa classe non esiste.",
  all61703: "Questa produzione scritta non è disponibile in questa classe.",
  all61704: "Non sei più connesso a questa classe.",
  all61705: "Errore del database.",
  all61801: "Dati non validi.",
  all61802: "Questa classe non esiste.",
  all61803: "Non sei il proprietario di questa classe.",
  all61804: "L'elenco delle produzioni scritte di questa classe è cambiato. Riprova.",
  all61805: "Errore del database.",
  all61901: "Dati non validi.",
  all61902: "Questa produzione scritta non esiste.",
  all61903: "Non sei il proprietario di questa produzione scritta.",
  all61904: "Ci sono già 20 file allegati: eliminane uno prima di aggiungerne un altro.",
  all61905: "Il file è troppo grande (massimo 100 MB) o vuoto.",
  all61906: "Spazio insufficiente sul server, o impossibile salvare il file.",
  all61907: "Errore del database.",
  all62001: "Dati non validi.",
  all62002: "Questo caricamento non esiste o è stato annullato.",
  all62003: "Parte del file non valida.",
  all62004: "Impossibile salvare il file sul server.",
  all62101: "Dati non validi.",
  all62102: "Questo caricamento non esiste o è stato annullato.",
  all62103: "Il file non è stato inviato completamente.",
  all62104: "Impossibile salvare il file sul server.",
  all62105: "Errore del database.",
  all62201: "Dati non validi.",
  all62202: "Questo file allegato non esiste.",
  all62203: "Non sei il proprietario di questo file allegato.",
  all62204: "Errore del database.",

  // access/add
  all70101: "Dati non validi.",
  all70102: "Errore del database durante la creazione dell'accesso temporaneo.",

  // access/delete
  all70301: "Dati non validi.",
  all70302: "Questo accesso temporaneo non esiste.",
  all70303: "Non sei il proprietario di questo accesso temporaneo.",
  all70304: "Errore del database durante l'eliminazione dell'accesso temporaneo.",

  // access/extend
  all70401: "Dati non validi.",
  all70402: "Questo accesso temporaneo non esiste.",
  all70403: "Non sei il proprietario di questo accesso temporaneo.",
  all70404: "Errore del database durante il prolungamento dell'accesso temporaneo.",

  // access/password
  all70701: "Dati non validi.",
  all70702: "Questo accesso temporaneo non esiste.",
  all70703: "Non sei il proprietario di questo accesso temporaneo.",
  all70704: "Errore del database durante la modifica della password dell'accesso temporaneo.",

  // access/check
  all70501: "Dati non validi.",
  all70502: "Questo accesso temporaneo non esiste.",
  all70503: "Questo accesso temporaneo è scaduto.",

  // access/open
  all70601: "Dati non validi.",
  all70602: "Questo accesso temporaneo non esiste.",
  all70603: "Questo accesso temporaneo è scaduto.",
  all70604: "Password errata.",

  // presentation/add
  all80201: "Dati non validi.",
  all80202: "Questa cartella non esiste.",
  all80203: "Non sei il proprietario di questa cartella.",
  all80204: "Errore del database durante la creazione della presentazione.",

  // presentation/update
  all80301: "Dati non validi.",
  all80302: "Questa presentazione o cartella non esiste.",
  all80303: "Non sei il proprietario di questa presentazione o cartella.",
  all80304: "Errore del database durante la modifica della presentazione.",

  // presentation/delete
  all80401: "Dati non validi.",
  all80402: "Questa presentazione non esiste.",
  all80403: "Non sei il proprietario di questa presentazione.",
  all80404: "Errore del database durante l'eliminazione della presentazione.",

  // presentation/folder-add
  all80501: "Dati non validi.",
  all80502: "La cartella superiore non esiste.",
  all80503: "Non sei il proprietario della cartella superiore.",
  all80504: "Errore del database durante la creazione della cartella.",

  // presentation/folder-update
  all80601: "Dati non validi.",
  all80602: "Questa cartella non esiste.",
  all80603: "Non sei il proprietario di questa cartella.",
  all80604: "Una cartella non può essere spostata in sé stessa né in una delle sue sottocartelle.",
  all80605: "Errore del database durante la modifica della cartella.",

  // presentation/folder-delete
  all80701: "Dati non validi.",
  all80702: "Questa cartella non esiste.",
  all80703: "Non sei il proprietario di questa cartella.",
  all80704: "Errore del database durante l'eliminazione della cartella.",

  // presentation/slides
  all80801: "Dati non validi.",
  all80802: "Questa presentazione non esiste.",
  all80803: "Non sei il proprietario di questa presentazione.",

  // presentation/slides-set
  all80901: "Dati non validi.",
  all80902: "Questa presentazione non esiste.",
  all80903: "Non sei il proprietario di questa presentazione.",
  all80904: "Le diapositive sono state modificate in un'altra scheda.",
  all80905: "Errore del database durante il salvataggio delle diapositive.",

  // presentation/image-add
  all81001: "Dati non validi.",
  all81002: "Questa presentazione non esiste.",
  all81003: "Non sei il proprietario di questa presentazione.",
  all81004: "Questa immagine è troppo grande.",
  all81005: "Questo tipo di immagine non è supportato.",
  all81006: "Impossibile salvare l'immagine sul server.",
  all81007: "Errore del database durante l'aggiunta dell'immagine.",
  all81008: "L'anteprima dell'immagine non è valida.",
  all81201: "Dati non validi.",
  all81202: "Questa presentazione non esiste.",
  all81203: "Non sei il proprietario di questa presentazione.",
  all81301: "Dati non validi.",
  all81302: "Questa immagine non esiste.",
  all81303: "Non sei il proprietario di questa immagine.",
  all81304: "Questa immagine è troppo grande.",
  all81305: "Questo tipo di immagine non è supportato.",
  all81306: "Impossibile salvare l'immagine sul server.",
  all81307: "Errore del database durante la sostituzione dell'immagine.",
  all81308: "L'anteprima dell'immagine non è valida.",
  all81401: "Dati non validi.",
  all81402: "Questa immagine non esiste.",
  all81403: "Non sei il proprietario di questa immagine.",
  all81404: "Questa immagine è usata da una diapositiva, o dagli stili.",
  all81405: "Errore del database durante l'eliminazione dell'immagine.",

  // presentation/broadcast
  all81501: "Dati non validi.",
  all81502: "Questa aula non esiste.",
  all81503: "Nessuna presentazione è trasmessa in quest'aula.",

  // presentation/duplicate
  all81601: "Dati non validi.",
  all81602: "Questa presentazione non esiste.",
  all81603: "Non sei il proprietario di questa presentazione.",
  all81604: "Questa cartella contiene già una presentazione con questo nome.",
  all81605: "Impossibile copiare le immagini sul server.",
  all81606: "Errore del database durante la duplicazione della presentazione.",
};

export default IT;
