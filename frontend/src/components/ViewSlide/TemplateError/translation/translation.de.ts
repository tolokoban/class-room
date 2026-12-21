import FR from "./translation.fr";

const DE: typeof FR = {
  errorIn: "Fehler in „$1“: $2",
  unknownError: "unbekannter Fehler",
  // Expressions.
  unterminatedString: "ein Text in Anführungszeichen ist nicht geschlossen",
  unexpectedCharacter: "das Zeichen „$1“ ist unerwartet",
  unexpectedToken: "„$1“ ist hier unerwartet",
  unexpectedEnd: "der Ausdruck ist unvollständig",
  expected: "„$1“ wird erwartet",
  unknownVariable: "„$1“ existiert nicht",
  unknownFunction: "die Funktion „$1“ existiert nicht",
  tagExpected: "der Name eines Etiketts wird erwartet, in Anführungszeichen",
  divisionByZero: "Division durch null",
  notIndexable: "nur auf eine Liste darf eine Nummer in eckigen Klammern folgen",
  noItem: "die Liste hat kein Element Nummer $1 (das erste hat die Nummer 0)",
  rangeNotIntegers: "die Grenzen von „..“ müssen ganze Zahlen sein",
  listTooLong: "eine Liste darf nicht mehr als $1 Elemente haben",
  listsCompared: "Listen können nicht mit <, <=, > oder >= verglichen werden",
  differentTypes: "nur Werte desselben Typs können verglichen werden",
  numberExpected: "eine Zahl wird erwartet, nicht „$1“",
  infinite: "das Ergebnis ist zu groß",
  missingBrace: "die schließende Klammer „}“ fehlt",
  methodExpected: "nach dem Punkt „.“ wird der Name einer Funktion erwartet",
  argumentsCount: "die Funktion „$1“ erwartet $2 Argumente",
  listArgument: "die Funktion „$1“ erwartet eine Liste, nicht „$2“",
  textArgument: "die Funktion „$1“ erwartet einen Text, nicht die Liste „$2“",
  // Statements.
  listExpected: "nach „in“ wird eine Liste erwartet, nicht „$1“",
  forSyntax: "die erwartete Form ist „@for Name in Liste“",
  conditionExpected: "nach „@$1“ wird eine Bedingung erwartet",
  letSyntax: "die erwartete Form ist „@let Name = Wert“",
  nothingExpected: "nach „@$1“ wird nichts erwartet",
  noOpenIf: "„@$1“ muss auf ein „@if“ oder ein „@elif“ folgen",
  endWithoutBlock: "dieses „@end“ schließt kein „@for“, „@if“ oder „@skip“",
  missingEnd: "das „@end“ dieses „@$1“ fehlt",
  tooManyIterations: "die Schleifen dürfen insgesamt nicht mehr als $1 Durchläufe machen",
  skipSyntax: "die erwartete Form ist „@skip first“ oder „@skip last“",
  skipOutsideLoop: "„@skip“ muss innerhalb eines „@for“ stehen",
};

export default DE;
