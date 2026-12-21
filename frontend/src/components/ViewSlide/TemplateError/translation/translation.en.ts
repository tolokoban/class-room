import FR from "./translation.fr";

const EN: typeof FR = {
  errorIn: "Error in “$1”: $2",
  unknownError: "unknown error",
  // Expressions.
  unterminatedString: "a quoted text is not closed",
  unexpectedCharacter: "the character “$1” is unexpected",
  unexpectedToken: "“$1” is unexpected here",
  unexpectedEnd: "the expression is incomplete",
  expected: "“$1” is expected",
  unknownVariable: "“$1” does not exist",
  unknownFunction: "the function “$1” does not exist",
  tagExpected: "the name of a tag is expected, between quotes",
  divisionByZero: "division by zero",
  notIndexable: "only a list can be followed by a number between brackets",
  noItem: "the list has no item number $1 (the first one is number 0)",
  rangeNotIntegers: "the bounds of “..” must be whole numbers",
  listTooLong: "a list cannot have more than $1 items",
  listsCompared: "lists cannot be compared with <, <=, > or >=",
  differentTypes: "only values of the same type can be compared",
  numberExpected: "a number is expected, not “$1”",
  infinite: "the result is too big",
  missingBrace: "the closing brace “}” is missing",
  methodExpected: "the name of a function is expected after the dot “.”",
  argumentsCount: "the function “$1” expects $2 arguments",
  listArgument: "the function “$1” expects a list, not “$2”",
  textArgument: "the function “$1” expects a text, not the list “$2”",
  // Statements.
  listExpected: "a list is expected after “in”, not “$1”",
  forSyntax: "the expected form is “@for name in list”",
  conditionExpected: "a condition is expected after “@$1”",
  letSyntax: "the expected form is “@let name = value”",
  nothingExpected: "nothing is expected after “@$1”",
  noOpenIf: "“@$1” must follow an “@if” or an “@elif”",
  endWithoutBlock: "this “@end” closes no “@for”, “@if” nor “@skip”",
  missingEnd: "the “@end” of this “@$1” is missing",
  tooManyIterations: "the loops cannot run more than $1 times in all",
  skipSyntax: "the expected form is “@skip first” or “@skip last”",
  skipOutsideLoop: "“@skip” must be inside a “@for”",
};

export default EN;
