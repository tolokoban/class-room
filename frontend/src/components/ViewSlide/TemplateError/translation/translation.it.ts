import FR from "./translation.fr";

const IT: typeof FR = {
  errorIn: "Errore in « $1 »: $2",
  unknownError: "errore sconosciuto",
  // Expressions.
  unterminatedString: "un testo tra virgolette non è chiuso",
  unexpectedCharacter: "il carattere « $1 » è inatteso",
  unexpectedToken: "« $1 » è inatteso qui",
  unexpectedEnd: "l'espressione è incompleta",
  expected: "è atteso « $1 »",
  unknownVariable: "« $1 » non esiste",
  unknownFunction: "la funzione « $1 » non esiste",
  tagExpected: "è atteso il nome di un'etichetta, tra virgolette",
  divisionByZero: "divisione per zero",
  notIndexable: "solo una lista può essere seguita da un numero tra parentesi quadre",
  noItem: "la lista non ha l'elemento numero $1 (il primo è il numero 0)",
  rangeNotIntegers: "i limiti di « .. » devono essere numeri interi",
  listTooLong: "una lista non può avere più di $1 elementi",
  listsCompared: "le liste non possono essere confrontate con <, <=, > o >=",
  differentTypes: "solo valori dello stesso tipo possono essere confrontati",
  numberExpected: "è atteso un numero, non « $1 »",
  infinite: "il risultato è troppo grande",
  missingBrace: "manca la parentesi graffa di chiusura « } »",
  methodExpected: "dopo il punto « . » è atteso il nome di una funzione",
  argumentsCount: "la funzione « $1 » richiede $2 argomenti",
  listArgument: "la funzione « $1 » richiede una lista, non « $2 »",
  textArgument: "la funzione « $1 » richiede un testo, non la lista « $2 »",
  // Statements.
  listExpected: "dopo « in » è attesa una lista, non « $1 »",
  forSyntax: "la forma attesa è « @for nome in lista »",
  conditionExpected: "dopo « @$1 » è attesa una condizione",
  letSyntax: "la forma attesa è « @let nome = valore »",
  nothingExpected: "dopo « @$1 » non è atteso nulla",
  noOpenIf: "« @$1 » deve seguire un « @if » o un « @elif »",
  endWithoutBlock: "questo « @end » non chiude nessun « @for », « @if » o « @skip »",
  missingEnd: "manca il « @end » di questo « @$1 »",
  tooManyIterations: "i cicli non possono fare più di $1 giri in tutto",
  skipSyntax: "la forma attesa è « @skip first » o « @skip last »",
  skipOutsideLoop: "« @skip » deve essere all'interno di un « @for »",
};

export default IT;
