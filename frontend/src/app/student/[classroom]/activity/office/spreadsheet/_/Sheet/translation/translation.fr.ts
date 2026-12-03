const FR = {
  /** Decimal separator used in numbers: "," or ".". */
  decimalSeparator: ",",
  /** Separator of the arguments of a function: ";" or ",". */
  argumentSeparator: ";",
  fnSum: "SOMME",
  fnCount: "NB",
  fnCountA: "NBVAL",
  fnCountIf: "NB.SI",
  fnCountIfs: "NB.SI.ENS",
  fnAverage: "MOYENNE",
  fnIf: "SI",
  fnAnd: "ET",
  fnOr: "OU",
  fnNot: "NON",
  fnXLookup: "RECHERCHEX",
  true: "VRAI",
  false: "FAUX",
  errDiv0: "#DIV/0!",
  errName: "#NOM?",
  errRef: "#REF!",
  errValue: "#VALEUR!",
  errNA: "#N/A",
  errCirc: "#CIRC!",
  errSyntax: "#ERREUR!",
  formula: "Contenu de la cellule active",
  guessFormula: "Il faut deviner cette formule...",
  revealFormula: "Cliquer pour afficher la formule (enseignant uniquement)",
  copy: "Copier",
  paste: "Coller",
} satisfies Record<string, string>;

export default FR;
